import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-auth-button',
  standalone: true,
  imports: [MatIconModule],
  template: `
    <button
      [type]="type()"
      [disabled]="disabled() || loading()"
      [attr.aria-busy]="loading()"
      class="w-full flex items-center justify-center gap-2 py-4 px-4 rounded-xl font-bold transition-all duration-200"
      [class.bg-indigo-600]="variant() === 'primary'"
      [class.text-white]="variant() === 'primary'"
      [class.shadow-lg]="variant() === 'primary' && !disabled() && !loading()"
      [class.shadow-indigo-100]="variant() === 'primary' && !disabled() && !loading()"
      [class.dark:shadow-none]="variant() === 'primary'"
      [class.hover:bg-indigo-700]="variant() === 'primary' && !disabled() && !loading()"
      [class.hover:shadow-indigo-200]="variant() === 'primary' && !disabled() && !loading()"
      [class.bg-slate-100]="variant() === 'secondary'"
      [class.dark:bg-slate-800]="variant() === 'secondary'"
      [class.text-slate-900]="variant() === 'secondary'"
      [class.dark:text-slate-100]="variant() === 'secondary'"
      [class.hover:bg-slate-200]="variant() === 'secondary' && !disabled() && !loading()"
      [class.dark:hover:bg-slate-700]="variant() === 'secondary' && !disabled() && !loading()"
      [class.opacity-70]="disabled() || loading()"
      [class.cursor-not-allowed]="disabled() || loading()"
    >
      @if (loading()) {
        <mat-icon class="animate-spin text-[20px] w-[20px] h-[20px] leading-[20px]">refresh</mat-icon>
      }
      <ng-content></ng-content>
    </button>
  `
})
export class AuthButton {
  type = input<'button' | 'submit'>('button');
  disabled = input<boolean>(false);
  loading = input<boolean>(false);
  variant = input<'primary' | 'secondary'>('primary');
}
