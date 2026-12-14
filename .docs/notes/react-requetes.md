# Requêtes HTTP en React : fiche récap

Comment faire un GET, un POST, un PATCH et un DELETE avec TanStack Query, axios et Zod, rangés en couches.
Exemple fil rouge : la feature foyer (`/api/hubs`), le 2026-12-13.

Voir aussi : [drizzle-repository.md](drizzle-repository.md) (le côté API de ces mêmes routes).

---

## 1. La règle d'or : qui fait quoi

| Couche | Fichier | Rôle | Ne fait **jamais** |
| --- | --- | --- | --- |
| **Client HTTP** | `src/lib/http.ts` | Instance axios unique : URL de base, en-têtes, intercepteurs | Connaître une feature |
| **Schéma** | `features/{feature}/{feature}.schema.ts` | Décrit les données avec Zod (réponses de l'API et formulaires) et en déduit les types | Envoyer une requête |
| **Service** | `features/{feature}/{feature}.service.ts` | Une fonction par route : appelle axios, **valide la réponse** avec Zod, renvoie une donnée typée | Toucher au cache, à l'état ou à l'affichage |
| **Composant** | `features/{feature}/…Page.tsx` | Déclare `useQuery` / `useMutation`, affiche chargement, erreur et données, invalide le cache | Appeler axios directement |

> Le service **parle à l'API**, React Query **gère le cycle de vie** (chargement, cache, erreurs, nouvel essai), le composant **affiche**.

Pourquoi valider la réponse avec Zod ? TypeScript ne vérifie rien à l'exécution. `axios.get<Hub[]>()` est une promesse que tu te fais à toi-même : si l'API renvoie autre chose, tu le découvres plus loin, avec un `undefined` dans un composant. `schema.parse()` fait échouer la requête **au point d'entrée**, avec un message clair.

```
Composant ──useQuery──▶ hubsService.findAll() ──axios──▶ API
    ▲                          │
    └── data typée ◀── hubSchema.parse(response.data)
```

---

## 2. La mise en place (une seule fois)

### 2.1 Le client axios : `src/lib/http.ts`

```ts
import axios from "axios";

export const http = axios.create({
  baseURL: `${import.meta.env.VITE_BACKEND_URL}/api`, // l'API Nest a le préfixe global /api
  headers: { "Content-Type": "application/json" },
  timeout: 10_000,
});

// L'en-tête Authorization: Bearer … s'ajoutera ici, dans un intercepteur de requête.
// Où stocker le jeton : voir .docs/todo/auth/05-session-front.md.
```

Typer la variable d'environnement dans `src/vite-env.d.ts` :

```ts
/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_BACKEND_URL: string;
}
```

### 2.2 Le client React Query : `src/lib/query-client.ts` et `main.tsx`

```ts
// src/lib/query-client.ts
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000, // pendant 30 s, la donnée est considérée fraîche : pas de nouvelle requête
      retry: 1,          // un seul nouvel essai en cas d'échec (3 par défaut)
    },
  },
});
```

```tsx
// src/main.tsx
<StrictMode>
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={router} />
  </QueryClientProvider>
</StrictMode>
```

---

## 3. Le schéma : `features/hubs/hubs.schema.ts`

```ts
import { z } from "zod";

// --- Ce que l'API renvoie ---
export const hubSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  street: z.string(),
  city: z.string(),
  country: z.string(),
  createdAt: z.coerce.date(), // le JSON transporte une chaîne ISO : on la convertit en Date
  updatedAt: z.coerce.date(),
});
export const hubListSchema = z.array(hubSchema);
export type Hub = z.infer<typeof hubSchema>;

// --- Ce que le front envoie (mêmes règles que l'API : api/src/features/hubs/hubs.schema.ts) ---
export const createHubSchema = z.object({
  name: z.string().trim().min(1).max(100),
  street: z.string().trim().min(1).max(200),
  city: z.string().trim().min(1).max(100),
  country: z.string().trim().min(1).max(100),
});
export type CreateHubDto = z.infer<typeof createHubSchema>;

export const updateHubSchema = createHubSchema.partial();
export type UpdateHubDto = z.infer<typeof updateHubSchema>;

export type ListHubsParams = { limit?: number; offset?: number };
```

À retenir :
- **Deux sortes de schémas** : ceux de la réponse (validés dans le service) et ceux de l'envoi (validés par le formulaire, avec `zodResolver`).
- **Le type vient du schéma** (`z.infer`), jamais l'inverse : une seule source de vérité.
- Pas d'`enum` TypeScript côté front (`erasableSyntaxOnly` les interdit) : utiliser `z.enum([...])` ou un objet `as const`.

---

## 4. Le service : `features/hubs/hubs.service.ts`

```ts
import { http } from "@/lib/http";
import {
  hubListSchema,
  hubSchema,
  type CreateHubDto,
  type Hub,
  type ListHubsParams,
  type UpdateHubDto,
} from "./hubs.schema";

// Les clés de cache de la feature, rangées du plus large au plus précis
export const hubsKeys = {
  all: ["hubs"] as const,
  lists: () => [...hubsKeys.all, "list"] as const,
  list: (params: ListHubsParams) => [...hubsKeys.lists(), params] as const,
  detail: (id: string) => [...hubsKeys.all, "detail", id] as const,
};

export const hubsService = {
  // GET /hubs?limit=&offset=
  async findAll(params: ListHubsParams): Promise<Hub[]> {
    const { data } = await http.get("/hubs", { params });
    return hubListSchema.parse(data);
  },

  // GET /hubs/:id
  async findOne(id: string): Promise<Hub> {
    const { data } = await http.get(`/hubs/${id}`);
    return hubSchema.parse(data);
  },

  // POST /hubs
  async create(dto: CreateHubDto): Promise<Hub> {
    const { data } = await http.post("/hubs", dto);
    return hubSchema.parse(data);
  },

  // PATCH /hubs/:id
  async update(id: string, dto: UpdateHubDto): Promise<Hub> {
    const { data } = await http.patch(`/hubs/${id}`, dto);
    return hubSchema.parse(data);
  },

  // DELETE /hubs/:id : l'API répond 204, sans corps
  async remove(id: string): Promise<void> {
    await http.delete(`/hubs/${id}`);
  },
};
```

| Verbe | Méthode axios | Où vont les données | Réponse de l'API foyer |
| --- | --- | --- | --- |
| GET | `http.get(url, { params })` | Query string (`?limit=20`), construite par axios | `200` + JSON |
| POST | `http.post(url, body)` | Corps JSON | `201` + l'objet créé |
| PATCH | `http.patch(url, body)` | Corps JSON (seulement les champs modifiés) | `200` + l'objet modifié |
| DELETE | `http.delete(url)` | Rien (l'id est dans l'URL) | `204` sans corps |

À retenir :
- **axios lève une erreur pour tout statut hors 2xx** : pas de `if (!response.ok)` comme avec `fetch`.
- **`parse` lève une `ZodError`** si la réponse ne correspond pas : React Query la traite comme n'importe quelle erreur.
- **Les clés de cache sont hiérarchiques** : invalider `hubsKeys.lists()` invalide toutes les listes, quels que soient leurs paramètres, sans toucher aux détails.

---

## 5. Le composant : lire avec `useQuery`

### 5.1 GET : une liste

```tsx
import { useQuery } from "@tanstack/react-query";
import { hubsKeys, hubsService } from "../hubs.service";

export default function HubsPage() {
  const params = { limit: 20, offset: 0 };

  const { data: hubs, isPending, isError, error } = useQuery({
    queryKey: hubsKeys.list(params),
    queryFn: () => hubsService.findAll(params),
  });

  if (isPending) return <p>Chargement…</p>;
  if (isError) return <p>Erreur : {error.message}</p>;
  if (hubs.length === 0) return <p>Aucun foyer pour l'instant.</p>;

  return (
    <ul>
      {hubs.map((hub) => (
        <li key={hub.id}>{hub.name}</li>
      ))}
    </ul>
  );
}
```

Après les deux `return` anticipés, TypeScript sait que `hubs` est un `Hub[]` et plus un `Hub[] | undefined`.

### 5.2 GET : un élément

```tsx
const { id } = useParams();

const { data: hub, isPending, isError } = useQuery({
  queryKey: hubsKeys.detail(id!),
  queryFn: () => hubsService.findOne(id!),
  enabled: !!id, // pas de requête tant que l'id n'existe pas
});
```

**Toutes les variables utilisées par `queryFn` doivent apparaître dans `queryKey`.** Sinon, quand l'id change, React Query renvoie la donnée en cache de l'ancien id.

---

## 6. Le composant : écrire avec `useMutation`

Une mutation ne se lance pas toute seule : on appelle `mutate(variables)`, en général dans un `onSubmit` ou un `onClick`.

### 6.1 POST : créer

```tsx
const queryClient = useQueryClient();
const navigate = useNavigate();

const createHub = useMutation({
  mutationFn: hubsService.create,
  onSuccess: (hub) => {
    queryClient.invalidateQueries({ queryKey: hubsKeys.lists() }); // les listes sont périmées
    navigate(`/hubs/${hub.id}`);
  },
});

// avec react-hook-form + zodResolver(createHubSchema)
const onSubmit = (values: CreateHubDto) => createHub.mutate(values);

<button type="submit" disabled={createHub.isPending}>Créer</button>
{createHub.isError && <p>{createHub.error.message}</p>}
```

### 6.2 PATCH : modifier

```tsx
const updateHub = useMutation({
  mutationFn: ({ id, dto }: { id: string; dto: UpdateHubDto }) =>
    hubsService.update(id, dto),
  onSuccess: (hub) => {
    queryClient.setQueryData(hubsKeys.detail(hub.id), hub);          // l'API renvoie déjà l'objet à jour
    queryClient.invalidateQueries({ queryKey: hubsKeys.lists() });   // le nom a pu changer dans les listes
  },
});

updateHub.mutate({ id: hub.id, dto: { name: "Nouveau nom" } });
```

`mutationFn` reçoit **un seul argument** : pour en passer plusieurs, on les regroupe dans un objet.

### 6.3 DELETE : supprimer

```tsx
const removeHub = useMutation({
  mutationFn: hubsService.remove,
  onSuccess: (_data, id) => {
    queryClient.removeQueries({ queryKey: hubsKeys.detail(id) });    // le détail n'existe plus
    queryClient.invalidateQueries({ queryKey: hubsKeys.lists() });
    navigate("/hubs");
  },
});

<button onClick={() => removeHub.mutate(hub.id)} disabled={removeHub.isPending}>
  Supprimer
</button>
```

### 6.4 Après une mutation, que faire du cache ?

| Méthode | Effet | Quand l'utiliser |
| --- | --- | --- |
| `invalidateQueries({ queryKey })` | Marque la donnée périmée et la recharge si elle est affichée | Cas par défaut : simple et toujours juste |
| `setQueryData(key, data)` | Remplace la donnée en cache, sans requête | L'API renvoie déjà l'objet à jour (POST, PATCH) |
| `removeQueries({ queryKey })` | Supprime l'entrée du cache | La ressource n'existe plus (DELETE) |

---

## 7. Les états à connaître

| `useQuery` | Signification |
| --- | --- |
| `isPending` | Pas encore de donnée (premier chargement) |
| `isFetching` | Une requête est en cours, y compris un rechargement en arrière-plan alors que `data` est déjà là |
| `isError` / `error` | La dernière requête a échoué (erreur axios ou `ZodError`) |
| `isSuccess` / `data` | Donnée disponible |

| `useMutation` | Signification |
| --- | --- |
| `mutate(vars)` | Lance la mutation (les erreurs passent par `isError`, `onError`) |
| `mutateAsync(vars)` | Pareil, mais renvoie une promesse : à entourer d'un `try/catch` |
| `isPending` | En cours : désactiver le bouton |
| `isError` / `error` | Échec |
| `reset()` | Remet la mutation à zéro (efface l'erreur affichée) |

Lire le message d'erreur de l'API Nest (`{ statusCode, message }`) :

```ts
import { isAxiosError } from "axios";

export function getErrorMessage(error: Error): string {
  if (isAxiosError(error)) return error.response?.data?.message ?? error.message;
  return error.message;
}
```

---

## 8. Les pièges

| Piège | Symptôme | Correction |
| --- | --- | --- |
| Paramètre absent de la `queryKey` | La page affiche les données de l'ancien id ou de l'ancienne page | Mettre toutes les variables de `queryFn` dans la clé |
| `axios.get<Hub[]>()` sans Zod | Plantage loin de la cause (`undefined` dans un composant) | `schema.parse(data)` dans le service |
| Oublier d'invalider après une mutation | La liste n'affiche pas le foyer créé | `invalidateQueries` dans `onSuccess` |
| `createdAt` utilisé comme une `Date` | `hub.createdAt.toLocaleDateString is not a function` | `z.coerce.date()` dans le schéma |
| `useQuery` dans un `onClick` | Erreur « Invalid hook call » | Les hooks s'appellent en haut du composant ; une action utilisateur passe par `useMutation` |
| `VITE_BACKEND_URL` mal réglée | Toutes les requêtes en erreur réseau ou CORS | Vérifier le port de l'API (3000) et `FRONTEND_ORIGIN` côté Nest |
| `Hub[]` vide traité comme une erreur | Message d'erreur sur une liste vide | `[]` est un succès : gérer « aucun résultat » à part |

---

## 9. Checklist pour une nouvelle route

1. Schéma Zod de la réponse (et de l'envoi si besoin) dans `{feature}.schema.ts`.
2. Fonction dans `{feature}.service.ts` : appel axios + `parse`.
3. Clé de cache dans `{feature}Keys`.
4. Lecture → `useQuery` avec cette clé. Écriture → `useMutation` + invalidation dans `onSuccess`.
5. Gérer les quatre affichages : chargement, erreur, vide, données.
6. Tests : service (réponse valide, réponse invalide, erreur HTTP) et composant (les quatre affichages).

---

## Pour aller plus loin

- **`queryOptions`** (TanStack Query v5) : regrouper clé + `queryFn` dans le service (`hubsQueries.list(params)`). Le composant écrit alors `useQuery(hubsQueries.list(params))`, et la même définition sert au préchargement depuis un `loader` de React Router.
- **Hook personnalisé** (`useHubs()`) : si la même requête est déclarée dans plusieurs composants, l'extraire évite de répéter clé et options.
- **Mise à jour optimiste** : modifier le cache dans `onMutate` avant la réponse, et revenir en arrière dans `onError`.
- **React Query Devtools** (`@tanstack/react-query-devtools`) : voir le cache, les clés et les états en direct.
