import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./dish-list/dish-list.page').then(m => m.DishListPage)
  },
  {
    path: 'dishes',
    loadComponent: () => import('./dish-list/dish-list.page').then(m => m.DishListPage)
  }
];
