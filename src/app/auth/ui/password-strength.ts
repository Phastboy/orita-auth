import { Component, input, computed } from '@angular/core';

@Component({
  selector: 'app-password-strength',
  standalone: true,
  template: `
    <div class="flex flex-col gap-2 mt-2 ml-1" aria-live="polite">
      <div class="flex gap-1 h-1" aria-hidden="true">
        @for (bar of bars(); track $index) {
          <div 
            class="flex-1 rounded-full transition-colors duration-300"
            [class]="bar"
          ></div>
        }
      </div>
      <span class="text-[11px] font-bold uppercase tracking-wider" [class]="labelColor()">{{ label() }}</span>
    </div>
  `
})
export class PasswordStrength {
  password = input<string>('');

  score = computed(() => {
    const pwd = this.password();
    if (!pwd) return 0;
    let s = 0;
    if (pwd.length >= 8) s += 1;
    if (pwd.length >= 12) s += 1;
    if (/[A-Z]/.test(pwd)) s += 1;
    if (/[0-9]/.test(pwd)) s += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) s += 1;
    return Math.min(4, Math.max(1, s));
  });

  bars = computed(() => {
    const s = this.score();
    if (s === 0) return ['bg-slate-200 dark:bg-slate-800', 'bg-slate-200 dark:bg-slate-800', 'bg-slate-200 dark:bg-slate-800', 'bg-slate-200 dark:bg-slate-800'];
    
    let colorClass = 'bg-red-500';
    if (s === 2) colorClass = 'bg-orange-500';
    if (s === 3) colorClass = 'bg-amber-500';
    if (s === 4) colorClass = 'bg-emerald-500';

    return [
      s >= 1 ? colorClass : 'bg-slate-200 dark:bg-slate-800',
      s >= 2 ? colorClass : 'bg-slate-200 dark:bg-slate-800',
      s >= 3 ? colorClass : 'bg-slate-200 dark:bg-slate-800',
      s >= 4 ? colorClass : 'bg-slate-200 dark:bg-slate-800',
    ];
  });

  label = computed(() => {
    const s = this.score();
    if (s === 0) return 'Enter a password';
    if (s === 1) return 'Weak password';
    if (s === 2) return 'Fair password';
    if (s === 3) return 'Good password';
    return 'Strong password';
  });

  labelColor = computed(() => {
    const s = this.score();
    if (s === 0) return 'text-slate-400 dark:text-slate-500';
    if (s === 1) return 'text-red-600 dark:text-red-400';
    if (s === 2) return 'text-orange-600 dark:text-orange-400';
    if (s === 3) return 'text-amber-600 dark:text-amber-400';
    return 'text-emerald-600 dark:text-emerald-400';
  });
}
