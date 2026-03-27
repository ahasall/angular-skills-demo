import { Component, input, output, computed } from '@angular/core';
import { Dish } from '../dish.model';
import { CommonModule } from '@angular/common';
import { trigger, state, style, transition, animate, keyframes } from '@angular/animations';

@Component({
  selector: 'app-dish-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full border border-gray-100">
      <div class="relative h-48 w-full bg-gray-200">
        @if (dish().image) {
          <img [src]="dish().image" [alt]="dish().name" class="h-full w-full object-cover">
        } @else {
          <div class="h-full w-full flex items-center justify-center text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        }
        <button
          (click)="toggleLike.emit(dish().id)"
          class="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm hover:bg-white transition-colors group"
          [@heartBeat]="dish().liked ? 'liked' : 'unliked'"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            [class.fill-red-500]="dish().liked"
            [class.stroke-red-500]="dish().liked"
            [class.stroke-gray-400]="!dish().liked"
            [class.fill-none]="!dish().liked"
            class="h-6 w-6 transition-colors"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      <div class="p-5 flex flex-col flex-grow">
        <div class="flex justify-between items-start mb-2">
          <h3 class="text-lg font-bold text-gray-800 line-clamp-1">{{ dish().name }}</h3>
          <span class="text-emerald-600 font-bold">{{ dish().price | currency:'EUR' }}</span>
        </div>

        <div class="mt-auto flex items-center justify-between">
          <span
            class="px-3 py-1 rounded-full text-xs font-medium"
            [ngClass]="statusClasses()"
          >
            {{ dish().status }}
          </span>
        </div>
      </div>
    </div>
  `,
  animations: [
    trigger('heartBeat', [
      transition('unliked => liked', [
        animate('300ms ease-in', keyframes([
          style({ transform: 'scale(1)', offset: 0 }),
          style({ transform: 'scale(1.3)', offset: 0.5 }),
          style({ transform: 'scale(1)', offset: 1.0 })
        ]))
      ])
    ])
  ]
})
export class DishCardComponent {
  dish = input.required<Dish>();
  toggleLike = output<string>();

  statusClasses = computed(() => {
    switch (this.dish().status) {
      case 'Available':
        return 'bg-emerald-100 text-emerald-700';
      case 'Out of Stock':
        return 'bg-orange-100 text-orange-700';
      case 'Unavailable':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  });
}
