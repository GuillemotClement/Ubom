import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { AuthService } from '../../../core/auth/auth.service';
import { Router, RouterLink } from '@angular/router';
import { form, required, FormRoot } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { FormInputText } from '../../../components/form/form-input-text/form-input-text';
import { FormTitle } from '../../../components/form/form-title/form-title';

interface LoginFormModel {
  email: string;
  password: string;
}

const INITIAL_LOGIN_MODEL: LoginFormModel = {
  email: '',
  password: '',
};

@Component({
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    CheckboxModule,
    InputTextModule,
    FormInputText,
    FormTitle,
    FormRoot,
    RouterLink,
  ],
  selector: 'app-login-page',
  standalone: true,
  templateUrl: './login.html',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);

  loginModel = signal<LoginFormModel>({ ...INITIAL_LOGIN_MODEL });

  loginForm = form(
    this.loginModel,
    (schema) => {
      required(schema.email, { message: 'Un email est attendu' });
      required(schema.password, { message: 'Un mot de passe est attendu' });
    },
    {
      submission: {
        action: async (field) => {
          try {
            const result = await firstValueFrom(this.authService.login(field().value()));
            console.log('result login form in component: ', result);
            await this.router.navigate(['/dashboard']);
            return;
          } catch (err) {
            return {
              kind: 'server',
              message: err instanceof Error ? err.message : 'Login failed',
            };
          }
        },
      },
    },
  );

  protected resetForm(): void {
    this.loginForm().reset({ ...INITIAL_LOGIN_MODEL });
  }
}
