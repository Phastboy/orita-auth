import { Component, signal, OnInit } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { AuthButton } from './ui/auth-button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-verify-email',
  standalone: true,
  imports: [RouterLink, AuthButton, MatIconModule],
  template: `
    <div class="flex flex-col gap-6 items-center md:items-start text-center md:text-left">
      <div class="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-900 dark:text-slate-100 mb-2 border border-slate-100 dark:border-slate-700">
        <mat-icon class="text-[32px] w-[32px] h-[32px] leading-[32px] text-indigo-500">mail</mat-icon>
      </div>
      
      <div>
        <h2 class="text-3xl font-bold mb-2 text-slate-900 dark:text-white">Check your email</h2>
        <p class="text-slate-500 font-light mt-3 text-base leading-relaxed">
          We've sent a verification link to<br/>
          <span class="font-medium text-slate-900 dark:text-slate-200">{{ email() || 'your email' }}</span>
        </p>
      </div>

      <div class="w-full flex flex-col gap-4 mt-2">
        <app-auth-button 
          (click)="resend()" 
          [disabled]="cooldown() > 0 || loading()"
          [loading]="loading()"
        >
          {{ cooldown() > 0 ? 'Resend available in ' + cooldown() + 's' : 'Resend email' }}
        </app-auth-button>

        @if (sent()) {
          <div class="p-4 bg-emerald-50 dark:bg-emerald-500/10 rounded-xl border border-emerald-100 dark:border-emerald-500/20 flex items-center justify-center md:justify-start gap-3">
            <div class="w-2 h-2 rounded-full bg-emerald-400"></div>
            <span class="text-xs uppercase tracking-widest font-bold text-emerald-600 dark:text-emerald-400">Email resent</span>
          </div>
        }
      </div>

      <div class="mt-8 pt-6 border-t border-slate-50 dark:border-slate-800 w-full text-center md:text-left">
        <a routerLink="/auth/sign-in" class="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors inline-flex items-center gap-1">
          <mat-icon class="text-[16px] w-[16px] h-[16px] leading-[16px]">arrow_back</mat-icon>
          Back to sign in
        </a>
      </div>
    </div>
  `
})
export class VerifyEmail implements OnInit {
  email = signal('');
  cooldown = signal(0);
  loading = signal(false);
  sent = signal(false);

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['email']) {
        this.email.set(params['email']);
      }
    });
  }

  resend() {
    if (this.cooldown() > 0) return;
    
    this.loading.set(true);
    this.sent.set(false);
    
    setTimeout(() => {
      this.loading.set(false);
      this.sent.set(true);
      this.startCooldown();
    }, 1000);
  }

  startCooldown() {
    this.cooldown.set(60);
    const interval = setInterval(() => {
      this.cooldown.update(c => c - 1);
      if (this.cooldown() <= 0) {
        clearInterval(interval);
        this.sent.set(false);
      }
    }, 1000);
  }
}
