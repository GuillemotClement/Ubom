import { Component, inject } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';
import { firstValueFrom } from 'rxjs';
import { ButtonModule } from 'primeng/button';
import { Router } from '@angular/router';

@Component({
  imports: [ButtonModule],
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  authService = inject(AuthService);
  readonly router = inject(Router);

  async testRefresh() {
    try {
      const result = await firstValueFrom(this.authService.refresh());
      console.log('dashboard.refresh: ', result);
      return;
    } catch (err) {
      console.error(err);
    }
  }

  async logout() {
    try {
      await firstValueFrom(this.authService.logout());
    } catch (err) {
      console.error(err);
    }
  }
}
