import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormInputText } from '../../../components/form/form-input-text/form-input-text';
import { LucideUser, LucideMail, LucideKeyRound } from '@lucide/angular';
import { form, required, email, FormRoot, minLength, maxLength } from '@angular/forms/signals';
import { ButtonModule } from 'primeng/button';
import { AuthService } from '../../../core/auth/auth.service';
import { FormTitle } from '../../../components/form/form-title/form-title';
import { firstValueFrom } from 'rxjs';

interface RegisterFormModel {
  email: string;
  username: string;
  password: string;
}

const INITIAL_REGISTER_MODEL: RegisterFormModel = {
  email: '',
  username: '',
  password: '',
};

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    RouterLink,
    FormInputText,
    LucideUser,
    LucideMail,
    LucideKeyRound,
    FormRoot,
    ButtonModule,
    FormTitle,
  ],
  templateUrl: './register.html',
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  registerModel = signal<RegisterFormModel>({ ...INITIAL_REGISTER_MODEL });

  registerForm = form(
    // le formulaire associer
    this.registerModel,
    //  la validation
    (schema) => {
      required(schema.email, { message: 'Un email est attendu' });
      email(schema.email, { message: 'Un email valide est attendu' });

      required(schema.username, { message: "Un nom d'utilisateur est attendu" });
      minLength(schema.username, 2, {
        message: "Le nom d'utilisateur doit faire au moins 2 caractères",
      });
      maxLength(schema.username, 50, {
        message: "Le nom d'utilisateur ne peut pas faire plus de 50 caractères",
      });

      required(schema.password, { message: 'Un mot de passe est attendu' });
      minLength(schema.password, 8, {
        message: 'Le mot de passe doit faire au moins 8 caractères',
      });
    },
    // gestion soumission du formulaire
    {
      submission: {
        action: async (fields) => {
          try {
            // firstValueFrom permet de s'abonner, attends la premiere valeur et se désabonne
            // permet de faire partir la requete
            await firstValueFrom(this.authService.register(fields().value()));
            await this.router.navigate(['/dashboard']);
            return;
          } catch (err) {
            return {
              // retour imposer par le typage Angular
              kind: 'server',
              message: err instanceof Error ? err.message : 'Register failed',
            };
          }
        },
      },
    },
  );

  protected resetForm(): void {
    this.registerForm().reset({ ...INITIAL_REGISTER_MODEL });
  }
}
