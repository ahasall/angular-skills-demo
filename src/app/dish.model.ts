export type DishStatus = 'Available' | 'Out of Stock' | 'Unavailable';

export interface Dish {
  id: string; // Adding id for easier interaction (like)
  name: string;
  image?: string;
  price: number;
  status: DishStatus;
  liked: boolean;
}
