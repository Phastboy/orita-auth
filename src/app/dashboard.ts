import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, MatIconModule],
  template: `
    <div class="min-h-screen flex flex-col font-sans text-slate-900 bg-[#F8F9FA] dark:bg-slate-950">
      <!-- Navigation -->
      <header class="h-16 flex items-center justify-between px-6 md:px-12 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
        <div class="flex items-center gap-8">
          <a routerLink="/dashboard" class="flex items-center gap-2">
            <div class="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center">
              <div class="w-4 h-4 bg-white rounded-sm rotate-45"></div>
            </div>
            <span class="text-xl font-bold tracking-tight dark:text-white">Oríta</span>
          </a>
          
          <nav class="hidden md:flex items-center gap-6">
            <a routerLink="/dashboard" class="text-sm font-bold text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 py-5">Overview</a>
            <a routerLink="/settings" class="text-sm font-bold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors border-b-2 border-transparent py-5">Account Settings</a>
          </nav>
        </div>
        
        <a routerLink="/auth/sign-in" class="text-sm font-bold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors flex items-center gap-2">
          Sign out
        </a>
      </header>

      <!-- Main Content -->
      <main class="flex-1 flex flex-col p-6 md:p-12 lg:p-24 max-w-7xl mx-auto w-full">
        <div class="mb-10">
          <h1 class="text-3xl md:text-4xl font-light leading-tight mb-2 dark:text-white">Welcome back, <span class="font-bold">Demo User</span></h1>
          <p class="text-slate-500 font-light text-lg">You have successfully signed in. This is your personal dashboard.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div class="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col gap-3">
            <div class="w-10 h-10 bg-indigo-50 dark:bg-indigo-500/10 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <span class="material-symbols-outlined text-[20px]">explore</span>
            </div>
            <h3 class="font-bold dark:text-white">Discover</h3>
            <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">Find new local activities and events happening in your area this week.</p>
          </div>

          <div class="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col gap-3">
            <div class="w-10 h-10 bg-emerald-50 dark:bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <span class="material-symbols-outlined text-[20px]">group</span>
            </div>
            <h3 class="font-bold dark:text-white">Community</h3>
            <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">Connect with people who share your interests and join local groups.</p>
          </div>

          <div class="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col gap-3">
            <div class="w-10 h-10 bg-amber-50 dark:bg-amber-500/10 rounded-full flex items-center justify-center text-amber-600 dark:text-amber-400">
              <span class="material-symbols-outlined text-[20px]">event_note</span>
            </div>
            <h3 class="font-bold dark:text-white">Your Plans</h3>
            <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">View your upcoming saved activities and managed reservations.</p>
          </div>
        </div>

        <!-- Auth Flows Index -->
        <div class="border-t border-slate-200 dark:border-slate-800 pt-12">
          <div class="mb-8">
            <h2 class="text-2xl font-bold mb-2 dark:text-white">Authentication Flows Index</h2>
            <p class="text-slate-500">I built the <span class="font-semibold">Forgot Password</span> and <span class="font-semibold">Reset Password</span> flows in the very first pass! You can easily preview all the unauthenticated states below:</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a routerLink="/auth/forgot-password" class="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-md transition-all group">
              <div class="flex items-center justify-between mb-2">
                <span class="font-bold text-slate-900 dark:text-white">Forgot Password</span>
                <mat-icon class="text-slate-400 group-hover:text-indigo-500 transition-colors text-[20px]">arrow_forward</mat-icon>
              </div>
              <p class="text-xs text-slate-500">Email recovery flow</p>
            </a>
            
            <a routerLink="/auth/reset-password" class="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-md transition-all group">
              <div class="flex items-center justify-between mb-2">
                <span class="font-bold text-slate-900 dark:text-white">Reset Password</span>
                <mat-icon class="text-slate-400 group-hover:text-indigo-500 transition-colors text-[20px]">arrow_forward</mat-icon>
              </div>
              <p class="text-xs text-slate-500">New password creation</p>
            </a>

            <a routerLink="/auth/verify-email" class="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-md transition-all group">
              <div class="flex items-center justify-between mb-2">
                <span class="font-bold text-slate-900 dark:text-white">Verify Email</span>
                <mat-icon class="text-slate-400 group-hover:text-indigo-500 transition-colors text-[20px]">arrow_forward</mat-icon>
              </div>
              <p class="text-xs text-slate-500">Post-signup verification</p>
            </a>

            <a routerLink="/auth/sign-up" class="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-md transition-all group">
              <div class="flex items-center justify-between mb-2">
                <span class="font-bold text-slate-900 dark:text-white">Sign Up</span>
                <mat-icon class="text-slate-400 group-hover:text-indigo-500 transition-colors text-[20px]">arrow_forward</mat-icon>
              </div>
              <p class="text-xs text-slate-500">Registration flow</p>
            </a>
          </div>
        </div>
      </main>
    </div>
  `
})
export class Dashboard {}
