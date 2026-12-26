import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { hubService } from './hub.service';
import type { CreateHubDto } from './hub.schema';
/* -------------------------------------------------------------------------
 * 1. LES CLÉS DE CACHE
 * -------------------------------------------------------------------------
 * TanStack Query range chaque donnée dans un cache, identifiée par sa clé
 * (un tableau). Même clé = même donnée : si deux composants demandent
 * ["hubs", "detail", "abc"], une seule requête part et les deux partagent
 * le résultat.
 *
 * Les clés sont construites en arbre, chaque niveau reprend le précédent :
 *
 *   ["hubs"]                          → hubKeys.all
 *   ["hubs", "list"]                  → hubKeys.lists()
 *   ["hubs", "detail"]                → hubKeys.details()
 *   ["hubs", "detail", "abc"]         → hubKeys.detail("abc")
 *
 * Pourquoi un arbre ? Parce que l'invalidation fonctionne PAR PRÉFIXE :
 * invalider ["hubs"] invalide toutes les clés qui commencent par "hubs"
 * (liste + tous les détails). Invalider ["hubs", "list"] ne touche que la
 * liste. On choisit donc la précision de l'invalidation en choisissant le
 * niveau de la clé.
 *
 * `as const` fige le tableau : TypeScript le type comme le tuple exact
 * readonly ["hubs", "list"] et non comme un string[] quelconque.
 *
 * C'est le SEUL endroit où une clé est écrite à la main. Partout ailleurs
 * (useQuery, invalidateQueries, setQueryData…) on passe par hubKeys : une
 * faute de frappe dans une clé ne plante pas, elle crée juste une entrée
 * de cache différente, et l'invalidation ne vise plus rien.
 * ---------------------------------------------------------------------- */
export const hubKeys = {
  all: ['hubs'] as const,
  // Ce sont des fonctions (et pas des tableaux) pour que chaque appel
  // renvoie un nouveau tableau, et pour pouvoir recevoir un paramètre (id).
  lists: () => [...hubKeys.all, 'list'] as const,
  details: () => [...hubKeys.all, 'detail'] as const,
  // L'id fait partie de la clé : le hub A et le hub B ont chacun leur
  // propre entrée dans le cache (c'était le bug de l'ancienne clé ["hub"]).
  detail: (id: string) => [...hubKeys.details(), id] as const,
  byInvitationKey: (key: string) =>
    [...hubKeys.all, 'invitation', key] as const,
  requestToJoinKey: (hubId: string) =>
    [...hubKeys.all, 'requestToJoin', hubId] as const,
  setIsPrincipalKey: (hubId: string) =>
    [...hubKeys.all, 'setPrincipal', hubId] as const,
};

/* -------------------------------------------------------------------------
 * 2. LES LECTURES (queryOptions)
 * -------------------------------------------------------------------------
 * Une query, c'est toujours le couple { quelle clé, comment aller chercher
 * la donnée }. queryOptions() regroupe ce couple dans un objet typé.
 *
 * Intérêt : cet objet n'est pas lié à un hook. On peut le passer à
 *   - useQuery(...)                  → dans un composant
 *   - queryClient.prefetchQuery(...) → précharger au survol d'un lien
 *   - queryClient.getQueryData(...)  → lire le cache, déjà typé Hub[]
 *   - un `loader` de React Router    → charger avant d'afficher la page
 * et la clé et le type de la donnée restent toujours cohérents.
 * ---------------------------------------------------------------------- */
export const hubQueries = {
  list: () =>
    queryOptions({
      queryKey: hubKeys.lists(),
      // On passe la fonction elle-même (sans l'appeler) : TanStack
      // l'appellera quand il aura besoin de la donnée.
      queryFn: hubService.list,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: hubKeys.detail(id),
      // Ici on a besoin de l'id, donc on enveloppe dans une fonction
      // fléchée (sinon on appellerait details(id) immédiatement).
      queryFn: () => hubService.details(id),
    }),
  byInvitationKey: (key: string) =>
    queryOptions({
      queryKey: hubKeys.byInvitationKey(key),
      queryFn: () => hubService.findWithInvitationKey(key),
      // au lieu de declencher la requete a l'affichage du composant, celle ci est declencher a la soumission du formulaire
      // ici, lorsque la key est definis
      enabled: key !== '',
    }),
};

/* -------------------------------------------------------------------------
 * Hooks de lecture utilisés par les composants.
 * Ils renvoient { data, isPending, isError, error, ... }.
 * Au premier appel : requête réseau. Ensuite : réponse immédiate depuis le
 * cache, puis rafraîchissement en arrière-plan si la donnée est périmée
 * (staleTime, 0 par défaut).
 * ---------------------------------------------------------------------- */
export const useHubs = () => useQuery(hubQueries.list());
export const useHubDetail = (id: string) => useQuery(hubQueries.detail(id));
export const useFindHubWithInvitationKey = (key: string) =>
  useQuery(hubQueries.byInvitationKey(key));

/* -------------------------------------------------------------------------
 * 3. LES ÉCRITURES (mutations)
 * -------------------------------------------------------------------------
 * Une mutation modifie des données côté serveur. Le cache, lui, ne le sait
 * pas : après une création, la liste en cache est fausse (il manque le
 * nouveau hub). Le rôle du hook est donc de remettre le cache d'accord avec
 * le serveur.
 *
 * Partage des responsabilités :
 *   - le HOOK (ici) gère le CACHE. Ses callbacks s'exécutent toujours,
 *     même si le composant qui a lancé la mutation a disparu entre-temps.
 *   - le COMPOSANT gère l'UI (navigation, erreurs de formulaire) via les
 *     callbacks passés à mutate(values, { onSuccess, onError }).
 *     Ceux-là ne s'exécutent que si le composant est toujours affiché.
 * Le hook ne connaît ni le router ni le formulaire : il est réutilisable
 * et testable seul.
 * ---------------------------------------------------------------------- */
export const useCreateHub = () => {
  // Accès au cache global (celui fourni par QueryClientProvider).
  const queryClient = useQueryClient();

  return useMutation({
    // La fonction appelée par createHub.mutate(dto).
    mutationFn: (dto: CreateHubDto) => hubService.create(dto),

    // Après succès : on marque la liste comme périmée. Si un composant
    // l'affiche, elle est rechargée tout de suite ; sinon, elle le sera
    // au prochain affichage. Les détails ne sont pas touchés : créer un
    // hub ne modifie pas les hubs existants.
    //
    // La fonction fléchée RENVOIE la promesse d'invalidateQueries : la
    // mutation reste "pending" jusqu'à ce que la liste soit rechargée.
    // Quand le onSuccess du composant fait navigate("/hubs"), la liste
    // affichée est donc déjà à jour.
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: hubKeys.lists() }),
  });
};

export const useRequestToJoinHub = () => {
  // const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (hubId: string) => hubService.requestToJoinHub(hubId),
    onSuccess: () => {
      console.log('request send for join hub');
      return;
    },
  });
};

export const useSetIsPrincipalHub = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (hubId: string) => hubService.setIsPrincipalHub(hubId),
    // si reussite, on recharge la liste ce qui reload la liste
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: hubKeys.lists() });
    },
  });
};
