# Chore - infra-docker-dev

Lancer tout l'environnement de dev (base, API, front) avec Docker Compose, en une commande.

- Décidé : périmètre **dev uniquement**. La prod (Coolify) fera l'objet d'une issue séparée.
- Décidé : variables dans **un seul `.env` à la racine**, lu par compose (`api/.env.example` à fusionner dans `.env.example` racine).
- Décidé : lancement **uniquement via Docker** (plus de `pnpm start:dev` sur l'hôte).

- **Issue** : à créer · **Dépend de** : — · **Feature** : [Chore](README.md)

## Tâches

### Décisions à prendre (et justifier)

- [ ] Une même origine (proxy `/api` par `ng serve`) ou deux origines + CORS ? (à creuser : qu'est-ce qu'une origine, et pourquoi le navigateur bloque)
- [ ] Migrations Drizzle : manuelles (`docker compose exec api pnpm db:migrate`), au démarrage de l'API, ou service one-shot `migrate` ?
- [ ] Nommer les fichiers `Dockerfile.dev` pour laisser la place au `Dockerfile` de prod (Coolify le détecte par défaut).

### Nettoyage préalable

- [ ] Supprimer les blocs `frontend` / `backend` commentés de `compose.yml` (copiés d'un autre projet : Vite, `mediachest`, `./backend`).
- [ ] 🔴 `api/.env.example` est versionné avec des secrets qui ont l'air réels → remplacer par des valeurs factices et régénérer les secrets locaux.
- [ ] `frontend/src/environments/environment.ts` : `API_URL: 'http://localhost/api/3000'` est faux.
- [ ] `drizzle.config.ts` appelle `process.loadEnvFile()` → plante s'il n'y a pas de fichier `.env` dans le conteneur.

### Implémentation

- [ ] `api/Dockerfile.dev` (`pnpm start:dev`).
- [ ] `frontend/Dockerfile.dev` (`ng serve --host 0.0.0.0`, polling si le hot reload ne se déclenche pas sous WSL).
- [ ] `.dockerignore` dans chaque app (`node_modules`, `dist`, `.env`, `.angular`).
- [ ] Services `api` et `frontend` dans `compose.yml`, `depends_on: db: condition: service_healthy`, healthcheck API sur `/api/check-health`.
- [ ] `DATABASE_URL` pointe sur `db:5432` dans le conteneur (et plus `localhost`).
- [ ] Hot reload vérifié dans les deux apps (volumes + `node_modules` anonyme).
- [ ] README : une commande pour tout lancer.

## Tests

- [ ] Vérification manuelle : `docker compose up -d --wait` puis `curl` sur `/api/check-health` et sur le front.
- [ ] (Plus tard) Smoke test en CI.
- [ ] E2E back existants lancés contre la base du compose.

## Réalisé

- [x] `frontend/.nvmrc` ajouté (la CI front le référence).
