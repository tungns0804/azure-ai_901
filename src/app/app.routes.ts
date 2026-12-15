import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then((m) => m.Home) },
  { path: 'roadmap', loadComponent: () => import('./pages/roadmap/roadmap').then((m) => m.Roadmap) },
  { path: 'learn', loadComponent: () => import('./pages/learn/learn').then((m) => m.Learn) },
  { path: 'learn/:id', loadComponent: () => import('./pages/lesson/lesson').then((m) => m.LessonPage) },
  { path: 'architecture', loadComponent: () => import('./pages/architecture/architecture').then((m) => m.ArchitecturePage) },
  { path: 'summary', loadComponent: () => import('./pages/summary/summary').then((m) => m.Summary) },
  { path: 'practice', loadComponent: () => import('./pages/practice/practice').then((m) => m.Practice) },
  { path: 'practice/bank/review', loadComponent: () => import('./pages/bank-review/bank-review').then((m) => m.BankReview) },
  { path: 'practice/bank', loadComponent: () => import('./pages/bank/bank').then((m) => m.Bank) },
  { path: 'practice/:mode', loadComponent: () => import('./pages/quiz/quiz').then((m) => m.Quiz) },
  { path: '**', redirectTo: '' },
];
