// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-dashboard',
//   imports: [],
//   templateUrl: './dashboard.html',
//   styleUrl: './dashboard.scss',
// })
// export class Dashboard {

// }

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';

import { ThemeService } from '../../services/theme.service';
import { filter } from 'rxjs/operators';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { ApiService } from '../../services/api.service';

interface MenuItem {
  title: string;
  icon: string;
  route: string;
  badge?: number;
  children?: MenuItem[];
  showHeader?: boolean;
}

@Component({
  selector: 'app-dashboard',
  imports: [RouterModule, CommonModule, NgxChartsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  isSidebarCollapsed = false;
  currentRoute = '';
  userName = '';
  showHeader = true;

  constructor(
    private router: Router,

    public themeService: ThemeService,
    private apiSrv: ApiService
  ) {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.checkRoute(event.url);
      });
  }
  checkRoute(url: string): void {
    this.showHeader = url === '/dashboard' || url === '/dashboard/';
  }
  



  ngOnInit() {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.currentRoute = event.url;
      });
      
  }
  monthlySales = [
    { name: 'يناير', value: 1250 },
    { name: 'فبراير', value: 1890 },
    { name: 'مارس', value: 2150 },
    { name: 'أبريل', value: 1780 },
    { name: 'مايو', value: 2450 },
    { name: 'يونيو', value: 2980 },
  ];
  statusCard = [
    { icon: 'fas fa-shopping-cart', h: '1,234', span: 'الطلبات' },
    { icon: 'fas fa-dollar-sign', h: '1,234', span: 'الإيرادات' },
    { icon: 'fas fa-box', h: '1,234', span: 'المنتجات' },
  ];

  menuItems: MenuItem[] = [
    {
      title: 'لوحة التحكم',
      icon: 'fas fa-tachometer-alt',
      route: '/dashboard',
      showHeader: true,
    },
    {
      title: 'المنتجات',
      icon: 'fas fa-box',
      route: '/admin/products',
      children: [
        { title: 'جميع المنتجات', icon: 'fas fa-list', route: '/dashboard/product' },
        { title: 'إضافة منتج', icon: 'fas fa-plus', route: '/dashboard/add-product' },
        { title: 'التصنيفات', icon: 'fas fa-tags', route: '/admin/categories' },
      ],
    },
    {
      title: 'الطلبات',
      icon: 'fas fa-shopping-cart',
      route: '/admin/orders',
      badge: 5,
    },
    {
      title: 'العملاء',
      icon: 'fas fa-users',
      route: '/admin/customers',
    },
    {
      title: 'التقارير',
      icon: 'fas fa-chart-bar',
      route: '/admin/reports',
    },
    {
      title: 'الإعدادات',
      icon: 'fas fa-cog',
      route: '/admin/settings',
    },
  ];

  toggleSidebar() {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  logout() {
    // this.authService.logout();
  }

  isMenuItemActive(menuItem: MenuItem): boolean {
    return this.currentRoute.startsWith(menuItem.route);
  }

  hasChildren(menuItem: MenuItem): boolean {
    return !!menuItem.children && menuItem.children.length > 0;
  }
  getIconClass(index: number): string {
    const classes = ['primary', 'success', 'danger', 'warning'];
    return classes[index] || 'primary';
  }
}
