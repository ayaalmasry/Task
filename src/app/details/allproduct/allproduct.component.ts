import { Component, inject, Input } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { CommonModule } from '@angular/common';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSliderModule } from '@angular/material/slider';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { Testimonials } from '../../features/testimonials/testimonials';
import { SharedOperation } from '../../services/shared-operation';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import * as CartActions from '../../store/cart/cart.actions';
import * as CartSelectors from '../../store/cart/cart.selectors';
import { TranslatePipe } from '../../../pipe/translate-pipe';

@Component({
  selector: 'app-allproduct',
  imports: [
    CommonModule,
    MatPaginatorModule,
    MatCardModule,
    MatButtonModule,
    MatChipsModule,
    MatSelectModule,
    MatFormFieldModule,
    MatInputModule,
    MatSliderModule,
    FormsModule,
    MatIconModule,
    Testimonials,
    CommonModule,
    TranslatePipe,
  ],
  templateUrl: './allproduct.component.html',
  styleUrl: './allproduct.component.scss',
})
export class AllproductComponent {
  private store = inject(Store);

  @Input() allProductsTitle: string = '';
  @Input() showItem: boolean = false;

  allProducts: any[] = [];
  filteredProducts: any[] = [];
  visibleProducts: any[] = [];
  cartItemsCount$: Observable<number> | undefined;
  pageSize = 6;
  pageIndex = 0;
  pageSizeOptions = [6, 12, 18];

  filters = {
    priceRange: { min: 0, max: 1000 },
    minRating: 0,
    category: '',
    sortBy: 'name',
    sortOrder: 'asc',
  };

  categories: string[] = [];
  sortOptions = [
    { value: 'name', label: 'Name', icon: 'sort_by_alpha' },
    { value: 'price', label: 'Price', icon: 'attach_money' },
    { value: 'rating', label: 'Rating', icon: 'star' },
    { value: 'category', label: 'Category', icon: 'category' },
  ];
  constructor(
    private apiSrv: ApiService,
    private router: Router,
    private sharedOperationSrv: SharedOperation
  ) {
    this.cartItemsCount$ = this.store.select(CartSelectors.selectCartItemsCount);
  }

  ngOnInit() {
    this.loadProducts();
  }

  maxProductPrice(): number {
    if (this.allProducts.length === 0) return 1000;
    return Math.max(...this.allProducts.map((p) => p.price));
  }

  loadProducts() {
    this.apiSrv.getProducts().subscribe({
      next: (products) => {
        this.allProducts = products;
        this.initializeFilters();
        this.applyFilters();
      },
      error: (err) => console.log(err),
    });
  }

  initializeFilters() {
    this.categories = [...new Set(this.allProducts.map((p) => p.category))];

    const prices = this.allProducts.map((p) => p.price);
    this.filters.priceRange = {
      min: Math.min(...prices),
      max: Math.max(...prices),
    };
  }

  formatPrice(value: number): string {
    const currency = this.visibleProducts[0]?.currency || 'USD';
    return `${value} ${currency}`;
  }

  onMinPriceChange(value: number) {
    this.filters.priceRange.min = value;
    this.applyFilters();
  }

  onMaxPriceChange(value: number) {
    this.filters.priceRange.max = value;
    this.applyFilters();
  }

  applyFilters() {
    let filtered = [...this.allProducts];
    filtered = filtered.filter(
      (product) =>
        product.price >= this.filters.priceRange.min && product.price <= this.filters.priceRange.max
    );
    if (this.filters.minRating > 0) {
      filtered = filtered.filter((product) => product.rating >= this.filters.minRating);
    }

    if (this.filters.category) {
      filtered = filtered.filter((product) => product.category === this.filters.category);
    }

    filtered = this.sortProducts(filtered);

    this.filteredProducts = filtered;
    this.pageIndex = 0;
    this.updateVisibleProducts();
  }

  sortProducts(products: any[]): any[] {
    return products.sort((a, b) => {
      let valueA, valueB;

      switch (this.filters.sortBy) {
        case 'price':
          valueA = a.price;
          valueB = b.price;
          break;
        case 'rating':
          valueA = a.rating;
          valueB = b.rating;
          break;
        case 'category':
          valueA = a.category;
          valueB = b.category;
          break;
        default:
          valueA = a.title.toLowerCase();
          valueB = b.title.toLowerCase();
      }

      if (valueA < valueB) {
        return this.filters.sortOrder === 'asc' ? -1 : 1;
      }
      if (valueA > valueB) {
        return this.filters.sortOrder === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }

  updateVisibleProducts() {
    const startIndex = this.pageIndex * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.visibleProducts = this.filteredProducts.slice(startIndex, endIndex);
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.updateVisibleProducts();
  }

  viewProductDetails(product: any): void {
    this.router.navigate(['/products', product.id], {
      state: {
        productData: product,
        fromPage: 'products',
        timestamp: new Date().getTime(),
      },
    });
  }

  resetFilters() {
    const prices = this.allProducts.map((p) => p.price);
    this.filters = {
      priceRange: {
        min: Math.min(...prices),
        max: Math.max(...prices),
      },
      minRating: 0,
      category: '',
      sortBy: 'name',
      sortOrder: 'asc',
    };
    this.applyFilters();
  }

  toggleSortOrder() {
    this.filters.sortOrder = this.filters.sortOrder === 'asc' ? 'desc' : 'asc';
    this.applyFilters();
  }

  filteredCount(): number {
    return this.filteredProducts.length;
  }

  sortDisplayText(): string {
    const sortOption = this.sortOptions.find((opt) => opt.value === this.filters.sortBy);
    const orderIcon = this.filters.sortOrder === 'asc' ? '↑' : '↓';
    return `${sortOption?.label} ${orderIcon}`;
  }
  // add
  addToCart(product: any) {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
      this.router.navigate(['/signUp']);
      return;
    }
    const cartItem = {
      id: product.id,
      title: product.title,
      price: product.price,
      currency: product.currency,
      category: product.category,
      rating: product.rating,
      image: product.images,
      quantity: 1,
      addedAt: new Date().toISOString(),
    };

    this.saveToSessionStorage(cartItem);

    this.store.dispatch(CartActions.addToCart({ room: cartItem }));

    this.monitorAddProcess();
  }
  saveToSessionStorage(cartItem: any) {
    try {
      const existingItems = sessionStorage.getItem('cartItems');
      let cartItems = existingItems ? JSON.parse(existingItems) : [];

      const existingItemIndex = cartItems.findIndex((item: any) => item.id === cartItem.id);

      if (existingItemIndex > -1) {
        cartItems[existingItemIndex].quantity += 1;
      } else {
        cartItems.push(cartItem);
      }

      sessionStorage.setItem('cartItems', JSON.stringify(cartItems));

      this.sharedOperationSrv.showSuccess('تم إضافة المنتج إلى السلة');
    } catch (error) {
      this.sharedOperationSrv.showError('حدث خطأ في إضافة المنتج');
    }
  }

  monitorAddProcess() {
    this.store.select(CartSelectors.selectCartItems).subscribe((items) => {});
  }

  // deleteProduct
  deleteProduct(id: any) {
    this.apiSrv.deleteProduct(id).subscribe((res) => {
      this.sharedOperationSrv.showSuccess('تم حذف المنتج بنجاح');
    });
  }
}
