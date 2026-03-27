import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, delay, catchError } from 'rxjs';
import { Dish } from '../models/dish.model';

@Injectable({
  providedIn: 'root'
})
export class DishService {
  private http = inject(HttpClient);
  private apiUrl = '/dishes';

  // Mock data for fallback/demo
  private mockDishes: Dish[] = [
    { id: 1, name: 'Spaghetti Carbonara', price: 15.99, status: 'Available', liked: false, image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500&q=80' },
    { id: 2, name: 'Margherita Pizza', price: 12.50, status: 'Available', liked: true, image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?w=500&q=80' },
    { id: 3, name: 'Caesar Salad', price: 9.99, status: 'Out of Stock', liked: false, image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&q=80' },
    { id: 4, name: 'Beef Burger', price: 14.00, status: 'Available', liked: false, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80' },
    { id: 5, name: 'Sushi Platter', price: 25.00, status: 'Unavailable', liked: false, image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&q=80' },
    { id: 6, name: 'Chocolate Lava Cake', price: 7.50, status: 'Available', liked: true, image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500&q=80' },
  ];

  getDishes(): Observable<Dish[]> {
    // Attempt real call, fallback to mock if it fails (likely in this environment)
    return this.http.get<Dish[]>(this.apiUrl).pipe(
      delay(1000), // Simulate network latency
      catchError(() => {
        console.warn('Backend /dishes failed, using mock data');
        return of(this.mockDishes);
      })
    );
  }

  toggleLike(dishId: number): Observable<void> {
    // In a real app, this would be a PATCH call
    // For demo, we just return success
    return of(undefined).pipe(delay(200));
  }
}
