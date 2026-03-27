import { Component, OnInit, signal, computed, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DishService } from '../../services/dish.service';
import { Dish, DishStatus } from '../../models/dish.model';
import { DishCardComponent } from '../../components/dish-card/dish-card';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

@Component({
  selector: 'app-dish-list',
  standalone: true,
  imports: [CommonModule, FormsModule, DishCardComponent],
  templateUrl: './dish-list.html',
  styleUrl: './dish-list.css',
  animations: [
    trigger('listAnimation', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger('50ms', [
            animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class DishListPage implements OnInit {
  private dishService = inject(DishService);

  // States
  dishes = signal<Dish[]>([]);
  isLoading = signal<boolean>(true);
  error = signal<string | null>(null);

  // Filters
  searchTerm = signal<string>('');
  statusFilter = signal<DishStatus | 'All'>('All');
  sortByPrice = signal<boolean>(false);

  // Computed filtered and sorted list
  filteredDishes = computed(() => {
    let list = this.dishes();

    // Search filter
    if (this.searchTerm()) {
      const term = this.searchTerm().toLowerCase();
      list = list.filter(dish => dish.name.toLowerCase().includes(term));
    }

    // Status filter
    if (this.statusFilter() !== 'All') {
      list = list.filter(dish => dish.status === this.statusFilter());
    }

    // Sort by price
    if (this.sortByPrice()) {
      list = [...list].sort((a, b) => a.price - b.price);
    }

    return list;
  });

  ngOnInit() {
    this.fetchDishes();
  }

  fetchDishes() {
    this.isLoading.set(true);
    this.error.set(null);

    this.dishService.getDishes().subscribe({
      next: (data) => {
        this.dishes.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load dishes. Please try again.');
        this.isLoading.set(false);
      }
    });
  }

  handleLikeToggle(dishId: number) {
    // Optimistic update
    this.dishes.update(prev => 
      prev.map(d => d.id === dishId ? { ...d, liked: !d.liked } : d)
    );

    this.dishService.toggleLike(dishId).subscribe({
      error: () => {
        // Rollback if needed
        this.dishes.update(prev => 
          prev.map(d => d.id === dishId ? { ...d, liked: !d.liked } : d)
        );
      }
    });
  }

  toggleSort() {
    this.sortByPrice.update(v => !v);
  }
}
