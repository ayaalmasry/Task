import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { ApiService } from '../../services/api.service';
import { AllproductComponent } from '../allproduct/allproduct.component';
import { TranslatePipe } from '../../../pipe/translate-pipe';

@Component({
  selector: 'app-product',
  imports: [CommonModule, MatDividerModule, AllproductComponent, MatButtonModule, MatIconModule,TranslatePipe],
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss',
})
export class ProductComponent {
  @Input() Product: string = '';

  activeGroup: string = '';
  products: any;
  productGroups: { [key: string]: any[] } = {};
  currentIndexes: { [key: string]: number } = {};

  constructor(private apiSrv: ApiService) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.apiSrv.getProducts().subscribe({
      next: (products) => {
        this.productGroups = {};

        products.forEach((product: { type: string }) => {
          const type = product.type?.toLowerCase() || 'others';

          if (!this.productGroups[type]) {
            this.productGroups[type] = [];
            this.currentIndexes[type] = 0;
          }

          this.productGroups[type].push(product);
        });

        const firstGroup = Object.keys(this.productGroups)[0];
        if (firstGroup) {
          this.activeGroup = firstGroup;
        }
      },
      error: (err) => console.log(err),
    });
  }

  getTranslationKey(type: string) {
    const typeMap: { [key: string]: string } = {
      'new': 'product.type.new',
      'popular': 'product.type.popular',
      'best semeller': 'product.type.best.semeller',
      'others': 'product.type.others'
    };
    
    return typeMap[type.toLowerCase()] || 'product.type.others';
  }

  getVisibleProducts(groupKey: string): any[] {
    const products = this.productGroups[groupKey] || [];
    const currentIndex = this.currentIndexes[groupKey] || 0;
    return products.slice(currentIndex, currentIndex + 3);
  }

  hasPrevious(groupKey: string): boolean {
    return (this.currentIndexes[groupKey] || 0) > 0;
  }
  hasNext(groupKey: string): boolean {
    const products = this.productGroups[groupKey] || [];
    const currentIndex = this.currentIndexes[groupKey] || 0;
    return currentIndex + 3 < products.length;
  }

  previous(groupKey: string) {
    if (this.hasPrevious(groupKey)) {
      this.currentIndexes[groupKey] = Math.max(0, this.currentIndexes[groupKey] - 3);
    }
  }

  next(groupKey: string) {
    if (this.hasNext(groupKey)) {
      this.currentIndexes[groupKey] += 3;
    }
  }

  getCurrentPage(groupKey: string): number {
    const currentIndex = this.currentIndexes[groupKey] || 0;
    return Math.floor(currentIndex / 3) + 1;
  }

  getTotalPages(groupKey: string): number {
    const products = this.productGroups[groupKey] || [];
    return Math.ceil(products.length / 3);
  }
}
