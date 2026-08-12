import { Component, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { AuthInput } from './auth/ui/auth-input';
import { PasswordInput } from './auth/ui/password-input';
import { AuthButton } from './auth/ui/auth-button';
import { PasswordStrength } from './auth/ui/password-strength';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [RouterLink, AuthInput, PasswordInput, AuthButton, PasswordStrength, MatIconModule],
  template: `
    <div class="min-h-screen flex flex-col font-sans text-slate-900 bg-[#F8F9FA] dark:bg-slate-950">
      <header class="h-16 flex items-center justify-between px-6 md:px-12 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
        <div class="flex items-center gap-8">
          <a routerLink="/dashboard" class="flex items-center gap-2">
            <div class="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center">
              <div class="w-4 h-4 bg-white rounded-sm rotate-45"></div>
            </div>
            <span class="text-xl font-bold tracking-tight dark:text-white">Oríta</span>
          </a>
          <nav class="hidden md:flex items-center gap-6">
            <a routerLink="/dashboard" class="text-sm font-bold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors py-5 border-b-2 border-transparent">Overview</a>
            <a routerLink="/settings" class="text-sm font-bold text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 py-5">Account Settings</a>
          </nav>
        </div>
        
        <a routerLink="/auth/sign-in" class="text-sm font-bold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors">
          Sign out
        </a>
      </header>

      <main class="flex-1 flex flex-col p-6 md:p-12 max-w-4xl mx-auto w-full">
        <div class="mb-10">
          <h1 class="text-3xl md:text-4xl font-light leading-tight mb-2 dark:text-white">Account <span class="font-bold">Settings</span></h1>
          <p class="text-slate-500 font-light text-lg">Manage your security preferences and account status.</p>
        </div>

        <div class="flex flex-col gap-8">
          <!-- Change Password -->
          <section class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
            <div class="p-6 border-b border-slate-100 dark:border-slate-800">
              <h3 class="font-bold text-lg dark:text-white">Change Password</h3>
              <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">Update your password to keep your account secure.</p>
            </div>
            <form (submit)="onPasswordSubmit($event)" class="p-6 flex flex-col gap-5">
              <div class="max-w-md flex flex-col gap-5">
                <app-password-input
                  label="Current password"
                  [value]="currentPassword()"
                  (valueChange)="currentPassword.set($event)"
                  placeholder="Enter current password"
                  [disabled]="passwordLoading()"
                ></app-password-input>
                
                <div class="flex flex-col gap-1.5">
                  <app-password-input
                    label="New password"
                    [value]="newPassword()"
                    (valueChange)="newPassword.set($event)"
                    placeholder="Create new password"
                    [error]="passwordError()"
                    [disabled]="passwordLoading()"
                  ></app-password-input>
                  @if (newPassword()) {
                    <app-password-strength [password]="newPassword()"></app-password-strength>
                  }
                </div>

                <div class="pt-2">
                  <app-auth-button type="submit" [loading]="passwordLoading()">
                    Update password
                  </app-auth-button>
                </div>
                
                @if (passwordSuccess()) {
                  <div class="p-4 bg-emerald-50 dark:bg-emerald-500/10 rounded-xl border border-emerald-100 dark:border-emerald-500/20 flex items-center gap-3">
                    <div class="w-2 h-2 rounded-full bg-emerald-400"></div>
                    <span class="text-xs uppercase tracking-widest font-bold text-emerald-600 dark:text-emerald-400">Password updated successfully</span>
                  </div>
                }
              </div>
            </form>
          </section>

          <!-- Delete Account -->
          <section class="bg-white dark:bg-slate-900 rounded-2xl border border-red-100 dark:border-red-900/30 shadow-sm overflow-hidden mb-12">
            <div class="p-6 border-b border-red-50 dark:border-red-900/20 bg-red-50/50 dark:bg-red-900/10">
              <h3 class="font-bold text-lg text-red-600 dark:text-red-400">Danger Zone</h3>
              <p class="text-sm text-red-500/80 dark:text-red-400/80 mt-1">Permanently delete your Oríta account and all associated data.</p>
            </div>
            <div class="p-6">
              @if (!showDeleteConfirm()) {
                <button type="button" (click)="showDeleteConfirm.set(true)" class="py-3 px-6 rounded-xl font-bold transition-all duration-200 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20">
                  Delete Account
                </button>
              } @else {
                <div class="max-w-md flex flex-col gap-4 p-6 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-xl">
                  <p class="text-base font-bold text-red-800 dark:text-red-300">Are you absolutely sure?</p>
                  <p class="text-sm text-red-600 dark:text-red-400">This action cannot be undone. All your data will be permanently wiped.</p>
                  <div class="flex gap-3 mt-2">
                    <button type="button" (click)="showDeleteConfirm.set(false)" class="flex-1 py-3 px-4 rounded-xl font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                      Cancel
                    </button>
                    <button type="button" (click)="deleteAccount()" class="flex-1 py-3 px-4 rounded-xl font-bold bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-600/20 transition-all">
                      Yes, delete
                    </button>
                  </div>
                </div>
              }
            </div>
          </section>
        </div>
      </main>
    </div>
  `
})
export class Settings {
  currentPassword = signal('');
  newPassword = signal('');
  passwordLoading = signal(false);
  passwordSuccess = signal(false);
  passwordError = signal('');

  showDeleteConfirm = signal(false);

  constructor(private router: Router) {}

  onPasswordSubmit(event: Event) {
    event.preventDefault();
    this.passwordError.set('');
    this.passwordSuccess.set(false);

    if (!this.currentPassword() || !this.newPassword()) {
      this.passwordError.set('Please fill out all fields');
      return;
    }

    if (this.newPassword().length < 8) {
      this.passwordError.set('New password must be at least 8 characters');
      return;
    }

    this.passwordLoading.set(true);
    setTimeout(() => {
      this.passwordLoading.set(false);
      this.passwordSuccess.set(true);
      this.currentPassword.set('');
      this.newPassword.set('');
    }, 1000);
  }

  deleteAccount() {
    this.showDeleteConfirm.set(false);
    this.router.navigate(['/auth/sign-in']);
  }
}
