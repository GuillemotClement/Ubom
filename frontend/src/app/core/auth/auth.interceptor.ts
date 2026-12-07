import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';
import { catchError, switchMap, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';

const NO_REFRESH_URLS = new Set<string>([
  `${environment.API_URL}/auth/login`,
  `${environment.API_URL}/auth/register`,
  `${environment.API_URL}/auth/me`,
  `${environment.API_URL}/auth/logout`,
]);

function isNoRefreshUrl(url: string): boolean {
  const urlWithoutQuery = url.split('?')[0];
  return NO_REFRESH_URLS.has(urlWithoutQuery);
}

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);

  const isApiRequest = req.url.startsWith(environment.API_URL);
  const request = isApiRequest ? req.clone({ withCredentials: true }) : req;

  return next(request).pipe(
    catchError((err: HttpErrorResponse) => {
      // si l'erreur n'est pas un 401 ou route exclue, on laisse passer l'erreur
      if (err.status !== 401 || isNoRefreshUrl(req.url)) {
        return throwError(() => err);
      }

      return authService.refresh().pipe(
        switchMap(() => next(request)),
        catchError((refrehErr) => {
          // authService.logout().subscribe({ error: () => {} });
          return throwError(() => refrehErr);
        }),
      );
    }),
  );
};
