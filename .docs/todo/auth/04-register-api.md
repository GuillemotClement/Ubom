# Auth - register-api

Aligner `POST /api/auth/register` sur le login : mêmes règles d'email (normalisation, longueur), mot de passe borné pour bcrypt, et une inscription concurrente qui répond 409 plutôt que 500.

- **Issue** : à créer (partie de [#6](https://github.com/GuillemotClement/Korrweb-Dashboard/issues/6)) · **Dépend de** : [signIn-api](01-signIn-api.md) · **Feature** : [Auth](README.md)

## Tâches

- [ ] 🔴 Email non normalisé : `SignUpDto` n'a pas le `@Transform` (`trim().toLowerCase()`) de `SignInDto`, et `isEmailTaken` ne fait que `trim()`. Un compte inscrit avec `Test@Mail.com` **ne peut plus se connecter**, et `test@mail.com` / `Test@mail.com` peuvent coexister.
- [ ] 🔴 Email limité à **100** caractères comme au login : `@MaxLength(AUTH_CONSTANTS.EMAIL_MAX_LENGTH)` dans `SignUpDto` (aujourd'hui `@MaxLength(200)`). Sinon un compte inscrit avec un email de 101 à 200 caractères ne peut pas se connecter.
- [ ] 🟠 `MaxLength` du mot de passe en **octets** (bcrypt tronque à 72 octets) : `@MaxLength` compte des caractères, il faut une règle sur les octets.
- [ ] 🟠 Traduire l'erreur Postgres `23505` en `ConflictException` (dans le repository ou le service ?) pour qu'une inscription concurrente renvoie 409 et non 500 (course « vérifier puis insérer » de `signUp`).
- [ ] 🟠 Register révèle les emails existants : compromis UX/sécurité à assumer et documenter.
- [ ] 🟡 `username` unique **sensible à la casse** (`Bob` et `bob` coexistent) : voulu ?

## Tests

### Unitaire – `AuthService.signUp()` (`auth.service.spec.ts`)

- [ ] ✅ Données valides → utilisateur créé avec un mot de passe **haché** (jamais le mot de passe brut passé à `usersService.create`).
- [ ] ✅ Le hachage utilise `BCRYPT_ROUNDS`.
- [ ] ✅ Renvoie les tokens, `user` sans `password`.
- [ ] ⚠️ Username déjà pris → `ConflictException`, `create` jamais appelé.
- [ ] ⚠️ Email déjà pris → `ConflictException`, `create` jamais appelé.

### Unitaire – `SignUpDto` (`sign-up.dto.spec.ts`)

- [ ] ✅ Email normalisé comme au login.
- [ ] ✅ Email de 100 caractères accepté ; ⚠️ 101 refusé.
- [ ] ⚠️ Mot de passe < 8 caractères, username > 100 → erreurs.
- [ ] ⚠️ Mot de passe de 72 caractères mais > 72 **octets** (accents, emoji) → erreur.

### Unitaire – `AuthController` (`auth.controller.spec.ts`)

- [ ] ✅ `register` → appelle `sendTokens` avec les tokens du service et renvoie seulement `user`.

### E2E (`test/auth.e2e-spec.ts`)

- [ ] ⚠️ Inscription avec `Test@Mail.com` puis login avec `test@mail.com` → 200.
- [ ] ⚠️ Deux inscriptions simultanées avec le même email → une 201, une 409.

## Réalisé

- [x] E2E `POST /api/auth/register` → 201, deux cookies, corps sans `password` ; champ inconnu → 400 (`forbidNonWhitelisted`) (`e01a434`).
- [x] Coût bcrypt partagé `BCRYPT_ROUNDS = 12` utilisé par `signUp` (fait dans [signIn-api](01-signIn-api.md), `e56dcaf`).
