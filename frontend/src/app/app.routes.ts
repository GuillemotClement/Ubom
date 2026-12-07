import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
  },
  // {
  //   path: '',
  //   component: RootLayout,
  //   children: [
  //     {
  //       path: '',
  //       loadChildren: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
  //     },
  //   ],
  //   // { path: '', component: Homepage }],
  // },
  // {
  //   path: '',
  //   loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
  // },

  // {
  //   path: '',
  //   // redirectTo: Dashboard,
  //   pathMatch: 'full',
  // },
  // {
  //   path: 'dashboard',
  //   canActivate: [authGuard],
  //   loadComponent: () =>
  //     import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
  // },
  // {
  //   path: 'admin',
  //   canActivate: [authGuard, adminGuard],
  //   loadComponent: () => import('./features/admin/admin.component').then((m) => m.AdminComponent),
  // },
  // {
  //   path: '',
  //   redirectTo: 'dashboard',
  //   pathMatch: 'full',
  // },
  // { path: 'login', component: LoginPage }, // plein écran, sans header/footer
  // {
  //   path: '',
  //   component: RootLayout,
  //   children: [{ path: '', component: Homepage }],
  // },
  // { path: '**', redirectTo: '' },
];

// For get data user
// Any component — read auth state reactively
// import { Component, inject } from '@angular/core';
// import { AuthService } from '../core/auth/auth.service';

// @Component({
//   selector: 'app-nav',
//   standalone: true,
//   template: `
//     @if (authService.isAuthenticated()) {
//       <span>Welcome, {{ authService.user()?.name }}</span>
//       <button (click)="authService.logout()">Sign out</button>
//     } @else {
//       <a routerLink="/auth/login">Sign in</a>
//     }
//   `,
// })
// export class NavComponent {
//   authService = inject(AuthService);
// }
