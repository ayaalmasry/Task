import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { authGuard } from './features/auth.guard';
import { ProductDetailsComponent } from './details/product-details/product-details.component';
import { Dashboard } from './features/dashboard/dashboard';
import { DashboardProduct } from './features/dashboard/dashboard-product/dashboard-product';
import { OrderProduct } from './features/book-room/order-product';
import { AboutUs } from './features/about-us/about-us';
import { Testimonials } from './features/testimonials/testimonials';
import { AllproductComponent } from './details/allproduct/allproduct.component';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutUs },
  { path: 'all-products', component: AllproductComponent },
  { path: 'reviews', component: Testimonials },
  { path: 'products/:id', component: ProductDetailsComponent },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
     canActivateChild: [authGuard],
    children: [
      { path: 'product', component: DashboardProduct },
     
    ],
  },
  { path: 'order', component: OrderProduct, canActivate: [authGuard] },
  { path: 'signUp', component: SignUpComponent },
  { path: '**', redirectTo: '/home' },
];
