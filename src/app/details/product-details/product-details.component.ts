// product-details.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';


@Component({
  selector: 'app-product-details',
  imports: [
    CommonModule,
    MatButtonModule,
    MatChipsModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent implements OnInit {
  product: any = null;
  relatedProducts: any[] = [];
  selectedImage: string = '';

  // معلومات إضافية ثابتة
  additionalInfo = [
    { icon: 'local_shipping', text: 'Free shipping on orders over $50' },
    { icon: 'assignment_return', text: '30-day return policy' },
    { icon: 'support_agent', text: '24/7 customer support' }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private apiService: ApiService
  ) {}

  ngOnInit() {
    this.loadProductData();
  }

  private loadProductData() {
    const productData = window.history.state?.productData;
    
    if (productData) {
      this.product = productData;
      this.selectedImage = this.product.images[0];
      this.loadRelatedProducts();
    } else {
      this.loadProductFromAPI();
    }
  }

  private loadProductFromAPI() {
    const productId = this.route.snapshot.paramMap.get('id');
    
    // if (productId) {
    //   this.apiService.getProductById(+productId).subscribe({
    //     next: (product) => {
    //       this.product = product;
    //       this.selectedImage = this.product.images[0];
    //       this.loadRelatedProducts();
    //     },
    //     error: (error) => {
    //       console.error('Error loading product:', error);
    //     }
    //   });
    // }
  }

  private loadRelatedProducts() {
    if (this.product && this.product.category) {
      this.apiService.getProductsByCategory(this.product.category, this.product.id).subscribe({
        next: (products) => {
          this.relatedProducts = products;
        },
        error: (error) => {
          console.error('Error loading related products:', error);
        }
      });
    }
  }

  // دوال مساعدة
  getStarArray(rating: number): string[] {
    const stars = [];
    const fullStars = Math.floor(rating);
    
    for (let i = 0; i < fullStars; i++) {
      stars.push('★');
    }
    
    return stars;
  }

  calculateOriginalPrice(currentPrice: number, discountPercentage: number): number {
    return Math.round(currentPrice / (1 - discountPercentage / 100));
  }

  selectImage(image: string) {
    this.selectedImage = image;
  }

  viewRelatedProduct(product: any) {
    this.router.navigate(['/products', product.id], {
      state: { productData: product }
    });
  }

  goBack() {
    this.router.navigate(['/']);
  }

  addToCart(product?: any) {
    const productToAdd = product || this.product;
    console.log('Added to cart:', productToAdd);
  }

  buyNow() {
    console.log('Buy now:', this.product);
  }

  toggleFavorite(product: any) {
    console.log('Toggle favorite:', product);
  }
}