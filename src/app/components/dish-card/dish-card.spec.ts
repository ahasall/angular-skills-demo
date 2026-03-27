import { TestBed } from '@angular/core/testing';
import { DishCardComponent } from './dish-card';
import { Dish } from '../../models/dish.model';

describe('DishCardComponent', () => {
  const mockDish: Dish = {
    id: 1,
    name: 'Test Dish',
    price: 10.5,
    status: 'Available',
    liked: false
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DishCardComponent],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(DishCardComponent);
    const component = fixture.componentInstance;
    component.dish = mockDish;
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should display dish name', () => {
    const fixture = TestBed.createComponent(DishCardComponent);
    const component = fixture.componentInstance;
    component.dish = mockDish;
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h3')?.textContent).toContain('Test Dish');
  });
});
