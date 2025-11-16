import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

export interface LanguageConfig {
  code: string;
  name: string;
  dir: 'rtl' | 'ltr';
  flag: string;
}

@Injectable({
  providedIn: 'root'
})
export class LangService {
  private readonly STORAGE_KEY = 'preferredLanguage';
  
  public languages: LanguageConfig[] = [
    { code: 'ar', name: 'العربية', dir: 'rtl', flag: '🇸🇦' },
    { code: 'en', name: 'English', dir: 'ltr', flag: '🇺🇸' }
  ];

  constructor(private translate: TranslateService) {
    this.initializeLanguage();
  }

  private initializeLanguage(): void {
    // اللغات المتاحة
    this.translate.addLangs(this.languages.map(lang => lang.code));
    
    // تحديد اللغة الافتراضية
    const savedLang = localStorage.getItem(this.STORAGE_KEY);
    const browserLang = this.translate.getBrowserLang();
    const defaultLang = savedLang || (browserLang && this.languages.find(l => l.code === browserLang) ? browserLang : 'ar');
    
    this.setLanguage(defaultLang);
  }

  setLanguage(langCode: string): void {
    const langConfig = this.languages.find(lang => lang.code === langCode);
    if (!langConfig) return;

    this.translate.use(langCode).subscribe(() => {
      // تطبيق التغييرات على المستند
      this.applyLanguageToDocument(langConfig);
      
      // حفظ التفضيل
      localStorage.setItem(this.STORAGE_KEY, langCode);
    });
  }

  switchLanguage(): void {
    const currentLang = this.getCurrentLanguage();
    const newLangCode = currentLang.code === 'ar' ? 'en' : 'ar';
    this.setLanguage(newLangCode);
  }

  getCurrentLanguage(): LanguageConfig {
    const currentLang = this.translate.currentLang || 'ar';
    return this.languages.find(lang => lang.code === currentLang) || this.languages[0];
  }

  isRTL(): boolean {
    return this.getCurrentLanguage().dir === 'rtl';
  }

  private applyLanguageToDocument(langConfig: LanguageConfig): void {
    // تحديث attributes المستند
    document.documentElement.dir = langConfig.dir;
    document.documentElement.lang = langConfig.code;
    document.documentElement.setAttribute('data-lang', langConfig.code);
    
    // إضافة/إزالة classes
    document.body.classList.remove('rtl', 'ltr');
    document.body.classList.add(langConfig.dir);
    
    // تحديث title بناءً على اللغة
    this.updateDocumentTitle();
  }

  private updateDocumentTitle(): void {
    this.translate.get('APP.TITLE').subscribe(title => {
      document.title = title;
    });
  }
}