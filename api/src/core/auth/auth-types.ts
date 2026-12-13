import type { User } from '../../features/users/users.model.js';

// Déclare le type de l'utilisateur une fois : @CurrentUser(), AuthenticationContext
// et les providers le suivent.
declare module '@nestjs/authentication' {
  interface AuthenticationTypes {
    user: User;
  }
}
