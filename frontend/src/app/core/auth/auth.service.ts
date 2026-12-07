import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { AuthResponse, AuthUser, LoginRequest, RegisterRequest } from './models/auth.model';
import { tap, catchError, throwError, Observable, finalize } from 'rxjs';

const TOKEN_KEY = 'auth_token';
// const REFRESH_TOKEN = 'refresh_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  // TOOD: use envrionement variable
  private apiUrl = environment.API_URL;

  private _user = signal<AuthUser | null>(this.loadUserFromToken());

  // PUBLIC REACTIVE STATE
  readonly user = this._user.asReadonly();
  readonly isAuthenticated = computed(() => this._user() !== null);
  readonly isAdmin = computed(() => this._user()?.role === 'admin');

  refresh() {
    return this.http.get(`${this.apiUrl}/auth/me`, {}).pipe(
      tap((response) => {
        console.log('response on service.refresh', response);
      }),
      catchError((err) => {
        console.error('error authService.refresh', err);
        const message = err.error?.message ?? 'Error';
        return throwError(() => new Error(message));
      }),
    );
  }

  login(credentials: LoginRequest) {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, credentials).pipe(
      tap((response) => {
        this._user.set(response.user);
      }),
      catchError((err) => {
        console.error('error login service: ', err);
        const message = err.error?.message ?? 'Login failed. Please try again.';
        return throwError(() => new Error(message));
      }),
    );
  }

  register(payload: RegisterRequest) {
    console.log('from service', payload);
    // construction de l'Observable -> indique que lorsque que quelqu'un s'abonne, il doit faire une requete POST
    return (
      this.http
        .post<AuthResponse>(`${this.apiUrl}/auth/register`, payload)
        // pipie() ajoute des étapes
        .pipe(
          // tap() -> effet de bord. Il regarde la valeur qui passe sans la modifier
          // il s'execute que si quelqu'un s'abonne et que le serveur repond avec une 2XX
          tap((response) => {
            this._user.set(response.user);
          }),

          // intercepte une erreur 4XX-5XX et la transforme
          catchError((err) => {
            console.error('error register service: ', err);
            const message = err.error?.message ?? 'Register failed. Please try again.';
            return throwError(() => new Error(message));
          }),
        )
    );
  }

  logout(): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/auth/logout`, null).pipe(
      catchError((err) => {
        console.error('error for logout: ', err);
        const message = err.error?.message ?? 'Logout failed. Please try again';
        return throwError(() => new Error(message));
      }),
      finalize(() => {
        this._user.set(null);
        this.router.navigate(['/auth/login']);
      }),
    );
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  private loadUserFromToken(): AuthUser | null {
    const token = localStorage.getItem(TOKEN_KEY);

    if (!token) {
      return null;
    }

    try {
      // decode JWT payload to get user info
      const payload = JSON.parse(atob(token.split('.')[1]));

      if (payload.exp * 1000 < Date.now()) {
        localStorage.removeItem(TOKEN_KEY);
        return null;
      }

      return {
        id: payload.sub,
        email: payload.email,
        name: payload.name,
        role: payload.role,
      };
    } catch {
      return null;
    }
  }
}
