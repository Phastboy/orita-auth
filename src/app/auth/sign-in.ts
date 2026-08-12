import { Component, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { AuthInput } from './ui/auth-input';
import { PasswordInput } from './ui/password-input';
import { AuthButton } from './ui/auth-button';
import { OAuthButton } from './ui/oauth-button';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [RouterLink, AuthInput, PasswordInput, AuthButton, OAuthButton],
  template: `
    <div class="flex flex-col gap-6">
      <div class="mb-6 text-center md:text-left">
        <h2 class="text-3xl font-bold mb-2 text-slate-900 dark:text-white">Sign in</h2>
        <p class="text-slate-500 font-light">Enter your details to access your account</p>
      </div>

      <app-oauth-button provider="Google"></app-oauth-button>

      <div class="flex items-center gap-4 text-slate-300 dark:text-slate-600 my-2">
        <div class="flex-1 h-[1px] bg-slate-100 dark:bg-slate-800"></div>
        <span class="text-[10px] uppercase tracking-widest font-bold">or email</span>
        <div class="flex-1 h-[1px] bg-slate-100 dark:bg-slate-800"></div>
      </div>

      <form (submit)="onSubmit($event)" class="flex flex-col gap-5">
        <app-auth-input
          label="Email address"
          type="email"
          [value]="email()"
          (valueChange)="email.set($event)"
          placeholder="name@example.com"
          [error]="emailError()"
          [disabled]="loading()"
        ></app-auth-input>

        <div class="flex flex-col gap-1.5">
          <div class="flex justify-between items-center px-1">
            <label class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Password
            </label>
            <a routerLink="/auth/forgot-password" class="text-xs text-indigo-600 dark:text-indigo-400 font-semibold hover:underline">
              Forgot?
            </a>
          </div>
          <app-password-input
            [value]="password()"
            (valueChange)="password.set($event)"
            placeholder="Enter your password"
            [error]="passwordError()"
            [disabled]="loading()"
          ></app-password-input>
        </div>

        <app-auth-button type="submit" [loading]="loading()" class="mt-2">
          Sign in
        </app-auth-button>
      </form>

      <div class="mt-8 pt-6 border-t border-slate-50 dark:border-slate-800 text-center md:text-left">
        <p class="text-[11px] text-slate-400 uppercase tracking-widest leading-relaxed">
          Don't have an account? 
          <a routerLink="/auth/sign-up" class="font-bold text-indigo-600 dark:text-indigo-400 hover:underline ml-1">
            Create one
          </a>
        </p>
      </div>
    </div>
  `
})
export class SignIn {
  email = signal('');
  password = signal('');
  loading = signal(false);
  
  emailError = signal('');
  passwordError = signal('');

  constructor(private router: Router) {}

  onSubmit(event: Event) {
    event.preventDefault();
    this.emailError.set('');
    this.passwordError.set('');
    
    let valid = true;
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
    }

    if (!valid) return;

    this.loading.set(true);
    // Simulate API call
    setTimeout(() => {
      this.loading.set(false);
      // We would navigate to intended destination here
      // this.router.navigate(['/']);
    }, 1500);
  }
}
