export type DishStatus = 'Available' | 'Out of Stock' | 'Unavailable';

export interface Dish {
  id: number;
  name: string;
  image?: string;
  price: number;
  status: DishStatus;
  liked: boolean;
}
