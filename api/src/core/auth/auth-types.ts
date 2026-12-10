import { User } from '../../features/users/users.model..js';

declare module '@nestjs/authentication' {
  interface AuthenticationType {
    user: User;
  }
}
