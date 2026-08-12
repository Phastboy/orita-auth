import { Component, input, output, computed } from '@angular/core';

@Component({
  selector: 'app-auth-input',
  standalone: true,
  template: `
    <div class="flex flex-col gap-1.5">
      @if (label()) {
        <label [for]="id()" class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 ml-1">
          {{ label() }}
        </label>
      }
      <input
        [id]="id()"
        [type]="type()"
        [value]="value()"
        (input)="onInput($event)"
        [placeholder]="placeholder()"
        [disabled]="disabled()"
        [attr.aria-invalid]="!!error()"
        [attr.aria-describedby]="error() ? id() + '-error' : null"
        class="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900/30 focus:border-indigo-500 dark:focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400 dark:text-white"
        [class.border-red-500]="error()"
        [class.dark:border-red-500]="error()"
        [class.opacity-50]="disabled()"
      />
      @if (error()) {
        <span [id]="id() + '-error'" class="text-sm text-red-600 dark:text-red-400 font-medium ml-1" role="alert">{{ error() }}</span>
      }
    </div>
  `
})
export class AuthInput {
  label = input<string>('');
  type = input<string>('text');
  value = input<string>('');
  placeholder = input<string>('');
  error = input<string>('');
  disabled = input<boolean>(false);
  
  valueChange = output<string>();

  id = computed(() => `input-${Math.random().toString(36).substring(2, 9)}`);

  onInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.valueChange.emit(target.value);
  }
}
