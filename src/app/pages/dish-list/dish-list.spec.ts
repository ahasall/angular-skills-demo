import { TestBed } from '@angular/core/testing';
import { DishListPage } from './dish-list';
import { DishService } from '../../services/dish.service';
import { of } from 'rxjs';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

describe('DishListPage', () => {
  let dishServiceMock: any;

  beforeEach(async () => {
    dishServiceMock = {
      getDishes: () => of([
        { id: 1, name: 'Dish 1', price: 10, status: 'Available', liked: false },
        { id: 2, name: 'Dish 2', price: 20, status: 'Available', liked: false }
      ]),
      toggleLike: () => of(undefined)
    };

    await TestBed.configureTestingModule({
      imports: [DishListPage, NoopAnimationsModule],
      providers: [
        { provide: DishService, useValue: dishServiceMock },
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();
  });

  it('should filter dishes by name', () => {
    const fixture = TestBed.createComponent(DishListPage);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.searchTerm.set('Dish 1');
    fixture.detectChanges();

    expect(component.filteredDishes().length).toBe(1);
    expect(component.filteredDishes()[0].name).toBe('Dish 1');
  });

  it('should sort dishes by price', () => {
    const fixture = TestBed.createComponent(DishListPage);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.sortByPrice.set(true);
    fixture.detectChanges();

    expect(component.filteredDishes()[0].price).toBe(10);
    expect(component.filteredDishes()[1].price).toBe(20);
  });
});
