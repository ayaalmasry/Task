import { computed, Injectable, signal } from '@angular/core';
export type Theme = 'light' | 'dark';
@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly STORAGE_KEY = 'bazarna_theme';

 
  private currentTheme = signal<Theme>('light');


  public currentTheme$ = this.currentTheme.asReadonly();

 
  public isDarkMode = computed(() => this.currentTheme() === 'dark');

  constructor() {
    
  }


  toggleTheme(): void {
    const newTheme = this.currentTheme() === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  }

  setTheme(theme: Theme): void {
    this.currentTheme.set(theme);
    localStorage.setItem(this.STORAGE_KEY, theme);

    
    this.applyThemeToDocument(theme);
  }

  private applyThemeToDocument(theme: Theme): void {
    document.documentElement.setAttribute('data-theme', theme);

   
    document.body.classList.remove('light-theme', 'dark-theme');
    document.body.classList.add(`${theme}-theme`);

   
    this.updateMetaThemeColor(theme);
  }

  private updateMetaThemeColor(theme: Theme): void {
    const themeColor = theme === 'dark' ? '#121212' : '#3498db';
    let metaThemeColor = document.querySelector('meta[name="theme-color"]');

    if (!metaThemeColor) {
      metaThemeColor = document.createElement('meta');
      metaThemeColor.setAttribute('name', 'theme-color');
      document.head.appendChild(metaThemeColor);
    }

    metaThemeColor.setAttribute('content', themeColor);
  }

  getCurrentTheme(): Theme {
    return this.currentTheme();
  }
}
