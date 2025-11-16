import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { ThemeService } from '../../../services/theme.service';

import { Subject, Subscription } from 'rxjs';
import { TranslationService } from '../../../services/translation-service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit, OnDestroy {
  private langSubscription!: Subscription;
  currentLang: string = 'en';
  isSearching: boolean = false;
  private searchSubject = new Subject<string>();

  constructor(
    private router: Router,
    private themeSrv: ThemeService,
    private translationSrv: TranslationService
  ) {}

  ngOnInit() {
    this.langSubscription = this.translationSrv.onLanguageChange().subscribe((lang) => {
      this.currentLang = lang;
    });

    this.currentLang = this.translationSrv.getCurrentLang();
    
  }

  ngOnDestroy() {
    if (this.langSubscription) {
      this.langSubscription.unsubscribe();
    }
  }

  getTranslatedItems() {
    return [
      {
        name: this.translationSrv.translate('header.home'),
        path: '/home',
        key: 'home',
      },
      {
        name: this.translationSrv.translate('header.about'),
        path: '/about',
        key: 'about',
      },
      {
        name: this.translationSrv.translate('header.products'),
        path: '/all-products',
        key: 'products',
      },
      {
        name: this.translationSrv.translate('header.reviews'),
        path: '/reviews',
        key: 'reviews',
      },
    ];
  }

  contactItems = [
    {
      icon: 'fas fa-phone',
      text: '+1 (603)535-4592',
    },
    {
      icon: 'fas fa-envelope',
      text: 'Bazarna@carwash.com',
    },
  ];

  socialIcon = [
    { icon: 'fab fa-instagram', class: 'instagram' },
    { icon: 'fab fa-facebook-f', class: 'facebook' },
    { icon: 'fab fa-twitter', class: 'twitter' },
  ];

  toggleTheme() {
    this.themeSrv.toggleTheme();
  }

  isDarkMode(): boolean {
    return this.themeSrv.isDarkMode();
  }

  getThemeIcon(): string {
    return this.isDarkMode() ? 'fas fa-sun' : 'fas fa-moon';
  }

  getThemeTooltip(): string {
    return this.isDarkMode() ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  }
  // checked Login from User
  isLoggedIn(): boolean {
    const userItem = localStorage.getItem('currentUser');
    return userItem !== null;
  }
  // get UserName from LocalStorage
  getUserName(): string {
    const userItem = localStorage.getItem('currentUser');
    if (userItem) {
      const userData = JSON.parse(userItem);
      return userData.name || this.translationSrv.translate('header.welcome');
    }
    return '';
  }

  logOut() {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/']);
  }

  signUp() {
    this.router.navigate(['/signUp']);
  }

  // change Languages
  switchLanguage(lang: string) {
    this.translationSrv.setLanguage(lang);
  }

  // get current Lang Name
  getCurrentLanguageName(): string {
    return this.currentLang === 'en' ? 'English' : 'العربية';
  }
}
