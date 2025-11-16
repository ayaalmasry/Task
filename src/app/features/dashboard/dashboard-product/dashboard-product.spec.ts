import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardProduct } from './dashboard-product';

describe('DashboardProduct', () => {
  let component: DashboardProduct;
  let fixture: ComponentFixture<DashboardProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardProduct]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardProduct);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
