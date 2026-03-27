import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Dish } from './dish.model';
import { Observable, of, delay } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DishService {
  private http = inject(HttpClient);
  private apiUrl = '/dishes';

  private mockDishes: Dish[] = [
    { id: '1', name: 'Margherita Pizza', price: 12.5, status: 'Available', liked: false, image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80' },
    { id: '2', name: 'Classic Burger', price: 15.0, status: 'Available', liked: true, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80' },
    { id: '3', name: 'Sushi Platter', price: 25.0, status: 'Out of Stock', liked: false, image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80' },
    { id: '4', name: 'Caesar Salad', price: 10.0, status: 'Available', liked: false, image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=800&q=80' },
    { id: '5', name: 'Pasta Carbonara', price: 18.0, status: 'Unavailable', liked: false, image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=80' },
    { id: '6', name: 'Steak Frites', price: 32.0, status: 'Available', liked: true, image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80' }
  ];

  getDishes(): Observable<Dish[]> {
    // Attempting real call, fallback to mock if it fails (since backend might not be ready)
    return this.http.get<Dish[]>(this.apiUrl).pipe(
      catchError(() => of(this.mockDishes).pipe(delay(1000))) // Added delay to show loading state
    );
  }

  toggleLike(dishId: string): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/${dishId}/toggle-like`, {}).pipe(
      catchError(() => of(void 0).pipe(delay(200)))
    );
  }
}
