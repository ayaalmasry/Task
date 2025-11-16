// footer.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: false,

  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {
  quickLinks = [
    { path: '/home', label: 'Home', icon: 'home' },
    { path: '/products', label: 'Products', icon: 'shopping_bag' },
    { path: '/about', label: 'About Us', icon: 'info' },
    { path: '/contact', label: 'Contact', icon: 'mail' },
    { path: '/blog', label: 'Blog', icon: 'article' },
  ];

  categories = [
    { path: '/', label: 'Electronics', icon: 'devices' },
    { path: '/', label: 'Clothing', icon: 'checkroom' },
    { path: '/', label: 'Home & Garden', icon: 'home' },
    { path: '/', label: 'Sports', icon: 'sports' },
    { path: '/', label: 'Beauty', icon: 'spa' },
  ];

  contactInfo = [
    { icon: 'map-marker-alt', text: '123 Business Street, City, State 12345' },
    { icon: 'phone', text: '+1 (555) 123-4567' },
    { icon: 'envelope', text: 'support@bazarna.com' },
    { icon: 'clock', text: 'Mon-Fri: 9AM-6PM' },
  ];

  socialLinks = [
    { platform: 'Facebook', url: '#', icon: 'facebook-f', ariaLabel: 'Facebook' },
    { platform: 'Twitter', url: '#', icon: 'twitter', ariaLabel: 'Twitter' },
    { platform: 'Instagram', url: '#', icon: 'instagram', ariaLabel: 'Instagram' },
    { platform: 'LinkedIn', url: '#', icon: 'linkedin-in', ariaLabel: 'LinkedIn' },
  ];

  paymentMethods = [
    { name: 'Visa', icon: 'cc-visa' },
    { name: 'Mastercard', icon: 'cc-mastercard' },
    { name: 'PayPal', icon: 'cc-paypal' },
    { name: 'Apple Pay', icon: 'cc-apple-pay' },
    { name: 'Amazon Pay', icon: 'cc-amazon-pay' },
    { name: 'Stripe', icon: 'cc-stripe' },
  ];

  legalLinks = [
    { path: '/', label: 'Privacy Policy' },
    { path: '/', label: 'Terms of Service' },
    { path: '/', label: 'Cookie Policy' },
  ];

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
}
