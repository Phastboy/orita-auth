import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth/sign-in',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard').then(m => m.Dashboard)
  },
  {
    path: 'settings',
    loadComponent: () => import('./settings').then(m => m.Settings)
  },
  {
    path: 'auth',
    loadComponent: () => import('./auth/auth-shell').then(m => m.AuthShell),
    children: [
      { path: '', redirectTo: 'sign-in', pathMatch: 'full' },
      { path: 'sign-in', loadComponent: () => import('./auth/sign-in').then(m => m.SignIn) },
      { path: 'sign-up', loadComponent: () => import('./auth/sign-up').then(m => m.SignUp) },
      { path: 'verify-email', loadComponent: () => import('./auth/verify-email').then(m => m.VerifyEmail) },
      { path: 'forgot-password', loadComponent: () => import('./auth/forgot-password').then(m => m.ForgotPassword) },
      { path: 'reset-password', loadComponent: () => import('./auth/reset-password').then(m => m.ResetPassword) },
    ]
  }
];
