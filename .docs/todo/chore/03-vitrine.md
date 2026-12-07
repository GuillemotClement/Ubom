# Chore - vitrine

L'application sert à la gestion perso, exposée sur Internet, et pourra être présentée en entretien (décision du 2026-12-01). Protéger mes données et montrer la qualité du travail.

- **Issue** : à créer · **Dépend de** : — (au fil de l'eau) · **Feature** : [Chore](README.md)

## Tâches

### Protéger les données perso

- [ ] Sauvegardes de la base : `pg_dump` planifié, et **tester une restauration**.
- [ ] **Instance de démo** séparée, avec des données fictives et un compte de démo, pour ne jamais montrer les vraies données.

### Montrer le travail en entretien

- [ ] **README « Sécurité »** : expliquer chaque choix et son alternative écartée (cookies `httpOnly` vs `localStorage`, rotation du refresh token, SHA-256 du refresh vs bcrypt du mot de passe, expiration absolue, anti-énumération, throttling).
- [ ] **Badge CI** dans le README (la CI tourne déjà : lint, `tsc`, unitaires, intégration, E2E).
- [ ] **Couverture** affichée et seuils respectés (80 % configurés dans `vitest.config.ts`).
- [ ] **Historique Git propre** : commits conventionnels (déjà le cas), une PR par fonctionnalité avec description.

## Tests

—

## Réalisé

- [x] CI GitHub Actions : lint, `typecheck`, unitaires, intégration et E2E (PostgreSQL via Testcontainers) sur chaque PR (`ci_backend.yml`, `ci_frontend.yml`, #20).
