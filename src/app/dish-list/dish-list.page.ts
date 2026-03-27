import { Component, signal, computed, inject, resource } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DishService } from '../dish.service';
import { Dish, DishStatus } from '../dish.model';
import { DishCardComponent } from '../dish-card/dish-card.component';
import { FormsModule } from '@angular/forms';
import { lastValueFrom } from 'rxjs';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

@Component({
  selector: 'app-dish-list-page',
  standalone: true,
  imports: [CommonModule, DishCardComponent, FormsModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <!-- Header & Filters -->
      <div class="mb-10 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight">Our Menu</h1>
        
        <div class="flex flex-wrap items-center gap-4">
          <!-- Search -->
          <div class="relative min-w-64">
            <span class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input 
              type="text" 
              placeholder="Search dishes..." 
              [ngModel]="search()" 
              (ngModelChange)="search.set($event)"
              class="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-sm outline-none"
            >
          </div>

          <!-- Status Filter -->
          <select 
            [ngModel]="statusFilter()" 
            (ngModelChange)="statusFilter.set($event)"
            class="block py-2 px-4 border border-gray-200 bg-gray-50 rounded-lg focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-sm outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Available">Available</option>
            <option value="Out of Stock">Out of Stock</option>
            <option value="Unavailable">Unavailable</option>
          </select>

          <!-- Price Sort Toggle -->
          <button 
            (click)="toggleSort()"
            class="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
          >
            Sort by Price
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              class="h-4 w-4 text-emerald-600 transition-transform duration-300" 
              [class.rotate-180]="isSortAsc()"
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Main Content -->
      <div class="relative min-h-[400px]">
        @if (dishesResource.isLoading()) {
          <!-- Loading State -->
          <div class="absolute inset-0 flex flex-col items-center justify-center space-y-4">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
            <p class="text-gray-500 font-medium">Fetching culinary delights...</p>
          </div>
        } @else if (dishesResource.error()) {
          <!-- Error State -->
          <div class="absolute inset-0 flex flex-col items-center justify-center space-y-4 p-8 text-center bg-red-50 rounded-3xl border border-red-100">
            <div class="p-3 bg-red-100 rounded-full text-red-600">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h2 class="text-xl font-bold text-gray-900">Wait, something's cooking wrong...</h2>
            <p class="text-gray-600 max-w-md mx-auto">We couldn't load the menu. Please check your connection and try again.</p>
            <button 
              (click)="dishesResource.reload()"
              class="mt-4 px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors shadow-sm font-semibold"
            >
              Try Again
            </button>
          </div>
        } @else if (filteredDishes().length === 0) {
          <!-- Empty State -->
          <div class="absolute inset-0 flex flex-col items-center justify-center space-y-4 p-8 text-center border-2 border-dashed border-gray-200 rounded-3xl">
             <div class="p-4 bg-gray-50 rounded-full text-gray-400">
               <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
               </svg>
             </div>
             <h3 class="text-lg font-bold text-gray-900">No dishes found</h3>
             <p class="text-gray-500">Try adjusting your search or filters to find what you're looking for.</p>
             <button 
                (click)="resetFilters()"
                class="text-emerald-600 font-semibold hover:text-emerald-700 underline underline-offset-4"
              >
               Clear all filters
             </button>
          </div>
        } @else {
          <!-- Dish List -->
          <div 
            class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            [@listAnimation]="filteredDishes().length"
          >
            @for (dish of filteredDishes(); track dish.id) {
              <app-dish-card 
                [dish]="dish" 
                (toggleLike)="onToggleLike($event)"
              />
            }
          </div>
        }
      </div>
    </div>
  `,
  animations: [
    trigger('listAnimation', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(30px)' }),
          stagger(100, [
            animate('500ms cubic-bezier(0.35, 0, 0.25, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class DishListPage {
  private dishService = inject(DishService);

  search = signal('');
  statusFilter = signal<'All' | DishStatus>('All');
  isSortAsc = signal(true);

  dishesResource = resource({
    loader: () => lastValueFrom(this.dishService.getDishes())
  });

  filteredDishes = computed(() => {
    const dishes = this.dishesResource.value() || [];
    const searchTerm = this.search().toLowerCase();
    const status = this.statusFilter();
    const asc = this.isSortAsc();

    return dishes
      .filter(dish => {
        const matchesName = dish.name.toLowerCase().includes(searchTerm);
        const matchesStatus = status === 'All' || dish.status === status;
        return matchesName && matchesStatus;
      })
      .sort((a, b) => asc ? a.price - b.price : b.price - a.price);
  });

  toggleSort() {
    this.isSortAsc.update(v => !v);
  }

  resetFilters() {
    this.search.set('');
    this.statusFilter.set('All');
    this.isSortAsc.set(true);
  }

  onToggleLike(id: string) {
     const currentDishes = this.dishesResource.value();
     if (!currentDishes) return;

     // Optimistically update the UI
     this.dishesResource.update(dishes => 
       dishes?.map(d => d.id === id ? { ...d, liked: !d.liked } : d)
     );

     // Call service to persist
     this.dishService.toggleLike(id).subscribe({
       error: () => {
         // Rollback on error
         this.dishesResource.update(dishes => 
           dishes?.map(d => d.id === id ? { ...d, liked: !d.liked } : d)
         );
       }
     });
  }
}
