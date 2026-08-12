import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PasswordInput } from './ui/password-input';
import { AuthButton } from './ui/auth-button';
import { PasswordStrength } from './ui/password-strength';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [RouterLink, PasswordInput, AuthButton, PasswordStrength, MatIconModule],
  template: `
    <div class="flex flex-col gap-6">
      @if (!success()) {
        <div class="text-center md:text-left">
          <div class="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-900 dark:text-slate-100 md:mx-0 mx-auto mb-6 border border-slate-100 dark:border-slate-700">
            <mat-icon class="text-[24px] w-[24px] h-[24px] leading-[24px] text-indigo-500">lock_reset</mat-icon>
          </div>
          <h2 class="text-3xl font-bold mb-2 text-slate-900 dark:text-white">Set new password</h2>
          <p class="text-slate-500 font-light mt-2 text-base leading-relaxed">
            Must be at least 8 characters.
          </p>
        </div>

        <form (submit)="onSubmit($event)" class="flex flex-col gap-5 mt-2">
          <div class="flex flex-col gap-1">
            <app-password-input
              label="New password"
              [value]="password()"
              (valueChange)="password.set($event)"
              placeholder="Create a new password"
              [error]="passwordError()"
              [disabled]="loading()"
            ></app-password-input>
            @if (password()) {
              <app-password-strength [password]="password()"></app-password-strength>
            }
          </div>

          <app-password-input
            label="Confirm new password"
            [value]="confirmPassword()"
            (valueChange)="confirmPassword.set($event)"
            placeholder="Confirm your new password"
            [error]="confirmPasswordError()"
            [disabled]="loading()"
          ></app-password-input>

          <app-auth-button type="submit" [loading]="loading()" class="mt-4">
            Reset password
          </app-auth-button>
        </form>
      } @else {
        <div class="text-center md:text-left flex flex-col items-center md:items-start">
          <div class="w-16 h-16 bg-emerald-50 dark:bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6 border border-emerald-100 dark:border-emerald-500/20">
            <mat-icon class="text-[32px] w-[32px] h-[32px] leading-[32px]">check_circle</mat-icon>
          </div>
          <h2 class="text-3xl font-bold mb-2 text-slate-900 dark:text-white">Password reset</h2>
          <p class="text-slate-500 font-light mt-3 text-base leading-relaxed">
            Your password has been successfully reset. You can now use your new password to sign in.
          </p>
          <div class="w-full mt-8">
            <app-auth-button routerLink="/auth/sign-in">
              Continue to sign in
            </app-auth-button>
          </div>
        </div>
      }
    </div>
  `
})
export class ResetPassword {
  password = signal('');
  confirmPassword = signal('');
  loading = signal(false);
  success = signal(false);
  
  passwordError = signal('');
  confirmPasswordError = signal('');

  onSubmit(event: Event) {
    event.preventDefault();
    this.passwordError.set('');
    this.confirmPasswordError.set('');
    
    let valid = true;
    
    if (!this.password()) {
      this.passwordError.set('Password is required');
      valid = false;
    } else if (this.password().length < 8) {
      this.passwordError.set('Password must be at least 8 characters');
      valid = false;
    }

    if (this.password() !== this.confirmPassword()) {
      this.confirmPasswordError.set('Passwords do not match');
      valid = false;
    }

    if (!valid) return;

    this.loading.set(true);
    // Simulate API call
    setTimeout(() => {
      this.loading.set(false);
      this.success.set(true);
    }, 1500);
  }
}
