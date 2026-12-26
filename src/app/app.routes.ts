import { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { loadAllLessons, loadLesson } from './data/lessons';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then((m) => m.Home), data: { preload: true } },
  { path: 'roadmap', loadComponent: () => import('./pages/roadmap/roadmap').then((m) => m.Roadmap), data: { preload: true } },
  { path: 'learn', loadComponent: () => import('./pages/learn/learn').then((m) => m.Learn), data: { preload: true } },
  {
    path: 'learn/:id',
    loadComponent: () => import('./pages/lesson/lesson').then((m) => m.LessonPage),
    resolve: { body: (r: ActivatedRouteSnapshot) => loadLesson(r.params['id']) },
    data: { preload: true },
  },
  { path: 'architecture', loadComponent: () => import('./pages/architecture/architecture').then((m) => m.ArchitecturePage), data: { preload: true } },
  {
    path: 'summary',
    loadComponent: () => import('./pages/summary/summary').then((m) => m.Summary),
    resolve: { bodies: () => loadAllLessons() },
    data: { preload: true },
  },
  { path: 'practice', loadComponent: () => import('./pages/practice/practice').then((m) => m.Practice), data: { preload: true } },
  { path: 'practice/bank/review', loadComponent: () => import('./pages/bank-review/bank-review').then((m) => m.BankReview) },
  { path: 'practice/bank', loadComponent: () => import('./pages/bank/bank').then((m) => m.Bank) },
  { path: 'practice/:mode', loadComponent: () => import('./pages/quiz/quiz').then((m) => m.Quiz) },
  { path: '**', redirectTo: '' },
];
