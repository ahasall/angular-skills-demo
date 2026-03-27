import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Dish } from '../../models/dish.model';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-dish-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dish-card.html',
  styleUrl: './dish-card.css',
  animations: [
    trigger('heartAnimation', [
      transition(':increment', [
        style({ transform: 'scale(0.8)' }),
        animate('150ms ease-out', style({ transform: 'scale(1.3)' })),
        animate('150ms ease-in', style({ transform: 'scale(1)' }))
      ]),
      transition(':decrement', [
        style({ transform: 'scale(1.2)' }),
        animate('150ms ease-in-out', style({ transform: 'scale(1)' }))
      ])
    ])
  ]
})
export class DishCardComponent {
  @Input({ required: true }) dish!: Dish;
  @Output() likeToggle = new EventEmitter<number>();

  onLike() {
    this.likeToggle.emit(this.dish.id);
  }

  getStatusClass() {
    switch (this.dish.status) {
      case 'Available': return 'bg-green-100 text-green-700';
      case 'Out of Stock': return 'bg-orange-100 text-orange-700';
      case 'Unavailable': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  }
}
