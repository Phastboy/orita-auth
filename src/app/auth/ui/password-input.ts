import { Component, input, output, signal, computed } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-password-input',
  standalone: true,
  imports: [MatIconModule],
  template: `
    <div class="flex flex-col gap-1.5">
      @if (label()) {
        <label [for]="id()" class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 ml-1">
          {{ label() }}
        </label>
      }
      <div class="relative">
        <input
          [id]="id()"
          [type]="showPassword() ? 'text' : 'password'"
          [value]="value()"
          (input)="onInput($event)"
          [placeholder]="placeholder()"
          [disabled]="disabled()"
          [attr.aria-invalid]="!!error()"
          [attr.aria-describedby]="error() ? id() + '-error' : null"
          class="w-full pl-4 pr-12 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900/30 focus:border-indigo-500 dark:focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400 dark:text-white"
          [class.border-red-500]="error()"
          [class.dark:border-red-500]="error()"
          [class.opacity-50]="disabled()"
        />
        <button
          type="button"
          (click)="togglePassword()"
          class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 focus:outline-none"
          [attr.aria-label]="showPassword() ? 'Hide password' : 'Show password'"
          [attr.aria-pressed]="showPassword()"
          [disabled]="disabled()"
        >
          <mat-icon class="text-[20px] w-[20px] h-[20px] leading-[20px]">{{ showPassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
        </button>
      </div>
      @if (error()) {
        <span [id]="id() + '-error'" class="text-sm text-red-600 dark:text-red-400 font-medium ml-1" role="alert">{{ error() }}</span>
      }
    </div>
  `
})
export class PasswordInput {
  label = input<string>('');
  value = input<string>('');
  placeholder = input<string>('');
  error = input<string>('');
  disabled = input<boolean>(false);
  
  valueChange = output<string>();
  
  showPassword = signal(false);

  id = computed(() => `password-${Math.random().toString(36).substring(2, 9)}`);

  onInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.valueChange.emit(target.value);
  }

  togglePassword() {
    this.showPassword.update(v => !v);
  }
}
