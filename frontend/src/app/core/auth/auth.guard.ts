import { inject } from '@angular/core';
import { CanActivateFn, RedirectCommand, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  // preserve the attempted URL for redirect after login
  return new RedirectCommand(router.parseUrl('/auth/login'), {
    skipLocationChange: false,
  });
};

// role based guard
export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAdmin()) {
    return true;
  }

  return new RedirectCommand(router.parseUrl('/'), {
    skipLocationChange: false,
  });
};
