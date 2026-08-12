import { Component, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { AuthInput } from './ui/auth-input';
import { PasswordInput } from './ui/password-input';
import { AuthButton } from './ui/auth-button';
import { OAuthButton } from './ui/oauth-button';
import { PasswordStrength } from './ui/password-strength';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [RouterLink, AuthInput, PasswordInput, AuthButton, OAuthButton, PasswordStrength],
  template: `
    <div class="flex flex-col gap-6">
      <div class="mb-6 text-center md:text-left">
        <h2 class="text-3xl font-bold mb-2 text-slate-900 dark:text-white">Sign up</h2>
        <p class="text-slate-500 font-light">Create your Oríta account</p>
      </div>

      <app-oauth-button provider="Google"></app-oauth-button>

      <div class="flex items-center gap-4 text-slate-300 dark:text-slate-600 my-2">
        <div class="flex-1 h-[1px] bg-slate-100 dark:bg-slate-800"></div>
        <span class="text-[10px] uppercase tracking-widest font-bold">or email</span>
        <div class="flex-1 h-[1px] bg-slate-100 dark:bg-slate-800"></div>
      </div>

      <form (submit)="onSubmit($event)" class="flex flex-col gap-5">
        <app-auth-input
          label="Full name"
          [value]="name()"
          (valueChange)="name.set($event)"
          placeholder="Jane Doe"
          [error]="nameError()"
          [disabled]="loading()"
        ></app-auth-input>

        <app-auth-input
          label="Email address"
          type="email"
          [value]="email()"
          (valueChange)="email.set($event)"
          placeholder="name@example.com"
          [error]="emailError()"
          [disabled]="loading()"
        ></app-auth-input>

        <div class="flex flex-col gap-1">
          <app-password-input
            label="Password"
            [value]="password()"
            (valueChange)="password.set($event)"
            placeholder="Create a password"
            [error]="passwordError()"
            [disabled]="loading()"
          ></app-password-input>
          @if (password()) {
            <app-password-strength [password]="password()"></app-password-strength>
          }
        </div>

        <app-password-input
          label="Confirm password"
          [value]="confirmPassword()"
          (valueChange)="confirmPassword.set($event)"
          placeholder="Confirm your password"
          [error]="confirmPasswordError()"
          [disabled]="loading()"
        ></app-password-input>

        <app-auth-button type="submit" [loading]="loading()" class="mt-2">
          Create account
        </app-auth-button>
      </form>

      <footer class="mt-8 pt-6 border-t border-slate-50 dark:border-slate-800 text-center md:text-left">
        <p class="text-[11px] text-slate-400 uppercase tracking-widest leading-relaxed mb-4">
          By continuing, you agree to Oríta's <br class="hidden md:block" />
          <a href="#" class="underline underline-offset-4 hover:text-indigo-600 dark:hover:text-indigo-400">Terms of Service</a> & 
          <a href="#" class="underline underline-offset-4 hover:text-indigo-600 dark:hover:text-indigo-400">Privacy Policy</a>
        </p>
        <p class="text-[11px] text-slate-400 uppercase tracking-widest leading-relaxed">
          Already have an account? 
          <a routerLink="/auth/sign-in" class="font-bold text-indigo-600 dark:text-indigo-400 hover:underline ml-1">
            Sign in
          </a>
        </p>
      </footer>
    </div>
  `
})
export class SignUp {
  name = signal('');
  email = signal('');
  password = signal('');
  confirmPassword = signal('');
  loading = signal(false);
  
  nameError = signal('');
  emailError = signal('');
  passwordError = signal('');
  confirmPasswordError = signal('');

  constructor(private router: Router) {}

  onSubmit(event: Event) {
    event.preventDefault();
    this.nameError.set('');
    this.emailError.set('');
    this.passwordError.set('');
    this.confirmPasswordError.set('');
    
    let valid = true;
    if (!this.name()) {
      this.nameError.set('Name is required');
      valid = false;
    }
    
    if (!this.email()) {
      this.emailError.set('Email is required');
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email())) {
      this.emailError.set('Please enter a valid email');
      valid = false;
    }
    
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
      this.router.navigate(['/auth/verify-email'], { queryParams: { email: this.email() } });
    }, 1500);
  }
}
