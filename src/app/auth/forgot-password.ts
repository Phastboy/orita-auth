import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthInput } from './ui/auth-input';
import { AuthButton } from './ui/auth-button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [RouterLink, AuthInput, AuthButton, MatIconModule],
  template: `
    <div class="flex flex-col gap-6">
      @if (!success()) {
        <div class="text-center md:text-left">
          <div class="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-900 dark:text-slate-100 md:mx-0 mx-auto mb-6 border border-slate-100 dark:border-slate-700">
            <mat-icon class="text-[24px] w-[24px] h-[24px] leading-[24px] text-indigo-500">key</mat-icon>
          </div>
          <h2 class="text-3xl font-bold mb-2 text-slate-900 dark:text-white">Forgot password?</h2>
          <p class="text-slate-500 font-light mt-2 text-base leading-relaxed">
            Enter your email and we'll send you instructions to reset your password.
          </p>
        </div>

        <form (submit)="onSubmit($event)" class="flex flex-col gap-5 mt-2">
          <app-auth-input
            label="Email address"
            type="email"
            [value]="email()"
            (valueChange)="email.set($event)"
            placeholder="name@example.com"
            [error]="emailError()"
            [disabled]="loading()"
          ></app-auth-input>

          <app-auth-button type="submit" [loading]="loading()" class="mt-2">
            Send reset link
          </app-auth-button>
        </form>
      } @else {
        <div class="text-center md:text-left flex flex-col items-center md:items-start">
          <div class="w-16 h-16 bg-emerald-50 dark:bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6 border border-emerald-100 dark:border-emerald-500/20">
            <mat-icon class="text-[32px] w-[32px] h-[32px] leading-[32px]">check_circle</mat-icon>
          </div>
          <h2 class="text-3xl font-bold mb-2 text-slate-900 dark:text-white">Check your email</h2>
          <p class="text-slate-500 font-light mt-3 text-base leading-relaxed">
            If an account exists for <span class="font-medium text-slate-900 dark:text-slate-200">{{ email() }}</span>, you will receive password reset instructions shortly.
          </p>
          <div class="w-full mt-8">
            <app-auth-button variant="secondary" routerLink="/auth/sign-in">
              Return to sign in
            </app-auth-button>
          </div>
        </div>
      }

      @if (!success()) {
        <div class="mt-8 pt-6 border-t border-slate-50 dark:border-slate-800 w-full text-center md:text-left">
          <a routerLink="/auth/sign-in" class="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors inline-flex items-center justify-center md:justify-start gap-1">
            <mat-icon class="text-[16px] w-[16px] h-[16px] leading-[16px]">arrow_back</mat-icon>
            Back to sign in
          </a>
        </div>
      }
    </div>
  `
})
export class ForgotPassword {
  email = signal('');
  loading = signal(false);
  success = signal(false);
  emailError = signal('');

  onSubmit(event: Event) {
    event.preventDefault();
    this.emailError.set('');
    
    if (!this.email()) {
      this.emailError.set('Email is required');
      return;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email())) {
      this.emailError.set('Please enter a valid email');
      return;
    }
    
    this.loading.set(true);
    // Simulate API call
    setTimeout(() => {
      this.loading.set(false);
      this.success.set(true);
    }, 1200);
  }
}
