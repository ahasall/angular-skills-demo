import { Routes } from '@angular/router';
import { DishListPage } from './pages/dish-list/dish-list';

export const routes: Routes = [
  { path: '', redirectTo: 'dishes', pathMatch: 'full' },
  { path: 'dishes', component: DishListPage },
];
