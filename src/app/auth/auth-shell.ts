import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-auth-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <div class="min-h-screen flex flex-col md:flex-row overflow-hidden font-sans text-slate-900 bg-[#F8F9FA] dark:bg-slate-950">
      <!-- Sidebar -->
      <div class="hidden md:flex w-[420px] bg-[#0F172A] p-12 lg:p-16 flex-col justify-between text-white relative shrink-0">
        <div class="z-10">
          <div class="flex items-center gap-2 mb-12">
            <div class="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center">
              <div class="w-4 h-4 bg-white rounded-sm rotate-45"></div>
            </div>
            <span class="text-2xl font-bold tracking-tight">Oríta</span>
          </div>
          <h1 class="text-4xl font-light leading-tight mb-6">The front door to <span class="italic font-serif text-indigo-300">local discovery.</span></h1>
          <p class="text-slate-400 text-lg font-light leading-relaxed">Connect with your community, discover hidden gems, and experience the pulse of your neighborhood.</p>
        </div>
        <div class="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none overflow-hidden">
          <div class="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-indigo-500 blur-[100px]"></div>
        </div>
      </div>
      
      <!-- Main Content -->
      <div class="flex-1 flex flex-col bg-white dark:bg-slate-900 min-h-screen md:min-h-0 overflow-y-auto relative">
        <main class="flex-1 flex items-center justify-center p-8 sm:px-12 lg:px-24">
          <div class="w-full max-w-[400px]">
            <!-- Mobile Logo -->
            <div class="md:hidden flex items-center gap-2 mb-12 justify-center">
              <div class="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center">
                <div class="w-4 h-4 bg-white rounded-sm rotate-45"></div>
              </div>
              <span class="text-2xl font-bold tracking-tight dark:text-white">Oríta</span>
            </div>
            <router-outlet></router-outlet>
          </div>
        </main>
      </div>
    </div>
  `
})
export class AuthShell {}
