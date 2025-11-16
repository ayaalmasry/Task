import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Translation {
  [key: string]: string;
}

export interface Translations {
  [lang: string]: Translation;
}

@Injectable({
  providedIn: 'root',
})
export class TranslationService {
  private currentLang = new BehaviorSubject<string>('en');
  private translations: Translations = {
    en: {},
    ar: {},
  };

  constructor() {
    this.loadTranslations();
  }

  private loadTranslations() {
    this.translations['en'] = {
      'header.home': 'Home',
      'header.products': 'Products',
      'header.reviews': 'Reviews',
      'header.cart': 'Cart',
      'header.welcome': 'Welcome',
      'about.title': 'About Us',
      'product.title': 'Product that we are provided',
      'header.logout': 'Logout',
      'header.signup': 'Sign Up',
      'hero.welcome': 'Welcome to Bazarna',
      'hero.subtitle': 'Your Ultimate Online Shopping Destination',
      'hero.description':
        'Discover a world of quality products at unbeatable prices. From electronics to fashion, home essentials to luxury items - Bazarna brings the market to your fingertips.',
      'about.start': 'How It All Began',
      'about.par':
        ' Founded in 2020, Bazarna started as a small passion project with a big vision:to revolutionize online shopping in the Middle East. What began as a modestplatform for local artisans has grown into a comprehensive e-commerce destination serving millions of customers across the region',
      'about.header': 'Our Vision',
      'about.text':
        ' To become the leading e-commerce platform in the Middle East  empowering businesses and delighting customers through innovative  technology and exceptional service.',
      title: 'About Us',
      noProduct: 'No Product Availbale',
      totalP: 'Total Price for Product',
      orderProduct: 'orderProduct',
      orderNow: 'order Now',

      // المنتجات
      products: 'Products',
      'product.details': 'Product Details',
      'related.products': 'Related Products',
      'in.stock': 'In Stock',
      'out.of.stock': 'Out of Stock',
      'add.to.cart': 'Add to Cart',
      'buy.now': 'Buy Now',
      'product.type.new': 'New Arrivals',
      'product.type.popular': 'Popular Products',
      'product.type.best.semeller': 'Best Sellers',
      'product.type.others': 'Other Products',
      'allProduct.title': 'All Product',
      addtocart: 'Add to Cart',
      'delete-product': 'DeleteProduct',
      reviews: 'Reviews',
      'testimonial.1': `I've been using this product for a month now and it has exceeded all my expectations. The quality is outstanding and the customer service was exceptional. Highly recommended`,
      'testimonial.2': `I've been using this product for a month now and it has exceeded all my expectations. The quality is outstanding and the customer service was exceptional. Highly recommended`,
      'testimonial.3': `I've been using this product for a month now and it has exceeded all my expectations. The quality is outstanding and the customer service was exceptional. Highly recommended`,
      'footer.brand.description':
        'Your ultimate online shopping destination. We bring you the best products at unbeatable prices with exceptional customer service.',
      'footer.quick.links': 'Quick Links',
      'footer.categories': 'Categories',
      'footer.customer.support': 'Customer Support',
      'footer.contact.info': 'Contact Info',
      'footer.stay.updated': 'Stay Updated',
      'footer.newsletter.text':
        'Subscribe to our newsletter for the latest products and exclusive offers',
      'footer.email.placeholder': 'Enter your email address',
      'footer.subscribe': 'Subscribe',
      'footer.we.accept': 'We Accept',
      'footer.copyright': '© 2025 Bazarna. All rights reserved.',

      'footer.link.home': 'Home',
      'footer.link.products': 'Products',
      'footer.link.about': 'About Us',
      'footer.link.contact': 'Contact',
      'footer.link.reviews': 'Reviews',

      'footer.category.electronics': 'Electronics',
      'footer.category.clothing': 'Clothing',
      'footer.category.books': 'Books',
      'footer.category.home': 'Home & Garden',

      
      'footer.support.help': 'Help Center',
      'footer.support.shipping': 'Shipping Info',
      'footer.support.returns': 'Returns',
      'footer.support.faq': 'FAQ',

      
      'footer.contact.address': '123 Main Street, City, Country',
      'footer.contact.phone': '+1 234 567 890',
      'footer.contact.email': 'info@bazarna.com',
      'footer.contact.hours': 'Mon-Fri: 9AM-6PM',

      'PaymentMethod':'Payment Method',
      'header.about':'About'

      
    };

    this.translations['ar'] = {
      'header.home': 'الرئيسية',
      'header.products': 'المنتجات',
      'header.reviews': 'التقييمات',
      'header.cart': 'السلة',
      'about.title': 'من نحن',
      'product.title': 'المنتجات التي نقدمها',
      'product.type.new': 'وصل حديثاً',
      'product.type.popular': 'المنتجات الشعبية',
      'product.type.best.semeller': 'الأكثر مبيعاً',
      'product.type.others': 'منتجات أخرى',
      'allProduct.title': 'كل المنتجات',

      'header.logout': 'تسجيل الخروج',
      'header.signup': 'إنشاء حساب',
      'hero.welcome': 'مرحباً بكم في بازارنا',
      'hero.subtitle': 'وجهتكم النهائية للتسوق عبر الإنترنت',
      'hero.description':
        'اكتشف عالمًا من المنتجات عالية الجودة بأسعار لا تُقاوم. من الإلكترونيات إلى الأزياء، ومن أساسيات المنزل إلى القطع الفاخرة - بازارنا يجلب السوق إلى متناول يديك.',
      'about.start': 'كيف بدأنا',
      'about.par':
        'تأسس بازارنا في عام 2020 كمشروع شغف برؤية كبيرةإحداث ثورة في التسوق الإلكتروني في الشرق الأوسط. ما بدأ كمنصةمتواضعة للحرفيين المحليين تحول إلى وجهة شاملة للتجارة الإلكترونيةتخدم ملايين العملاء في جميع أنحاء المنطقة',
      'about.header': 'رؤيتنا',
      'about.text':
        '  أن نصبح المنصة الرائدة في التجارة الإلكترونية في الشرق الأوسط والخدمة الاستثنائية',
      'title': 'حول سياسة متجرنا',
      'noProduct': 'لاتوجد منتجات متاحة لعرضها',
      'totalP': 'المبلغ الكلي',
      'orderProduct': 'طلب المنتج',
      'orderNow': 'اطلب الأن',
      'addtocart': 'إضافة للسلة',
      'delete-product': 'حذف المنتجات',
      'reviews': 'تقيمات العملاء',
      'testimonial.1': `لقد كنت أستخدم هذا المنتج منذ شهر الآن وقد تجاوز جميع توقعاتي. الجودة استثنائية وخدمة العملاء كانت رائعة. أوصي به بشدة`,
      'testimonial.2': `لقد كنت أستخدم هذا المنتج منذ شهر الآن وقد تجاوز جميع توقعاتي. الجودة استثنائية وخدمة العملاء كانت رائعة. أوصي به بشدة`,
      'testimonial.3': `لقد كنت أستخدم هذا المنتج منذ شهر الآن وقد تجاوز جميع توقعاتي. الجودة استثنائية وخدمة العملاء كانت رائعة. أوصي به بشدة`,
      'footer.brand.description':
        'وجهتكم النهائية للتسوق عبر الإنترنت. نقدم لكم أفضل المنتجات بأسعار لا تُقاوم مع خدمة عملاء استثنائية.',
      'footer.quick.links': 'روابط سريعة',
      'footer.categories': 'التصنيفات',
      'footer.customer.support': 'دعم العملاء',
      'footer.contact.info': 'معلومات الاتصال',
      'footer.stay.updated': 'ابق على اطلاع',
      'footer.newsletter.text':
        'اشترك في نشرتنا الإخبارية للحصول على أحدث المنتجات والعروض الحصرية',
      'footer.email.placeholder': 'أدخل عنوان بريدك الإلكتروني',
      'footer.subscribe': 'اشتراك',
      'footer.we.accept': 'نقبل طرق الدفع التالية',
      'footer.copyright': '© 2025 بازارنا. جميع الحقوق محفوظة.',

      'footer.link.home': 'الرئيسية',
      'footer.link.products': 'المنتجات',
      'footer.link.about': 'من نحن',
      'footer.link.contact': 'اتصل بنا',
      'footer.link.reviews': 'التقييمات',

      'footer.category.electronics': 'إلكترونيات',
      'footer.category.clothing': 'ملابس',
      'footer.category.books': 'كتب',
      'footer.category.home': 'المنزل والحديقة',

      'footer.contact.address': 'الشارع الرئيسي 123، المدينة، البلد',
      'footer.contact.phone': '+1 234 567 890',
      'footer.contact.email': 'info@bazarna.com',
      'footer.contact.hours': 'الإثنين-الجمعة: 9 صباحاً-6 مساءً',

      'header.welcome': 'مرحباً',
      
      'products': 'المنتجات',
      'product.details': 'تفاصيل المنتج',
      'related.products': 'منتجات ذات صلة',
      'in.stock': 'متوفر في المخزون',
      'out.of.stock': 'غير متوفر',
      'add.to.cart': 'أضف إلى السلة',
      'buy.now': 'اشتري الآن',
      'PaymentMethod':'طريقة الدفع',
      'header.about':'حول'
    

         };
  }

  getCurrentLang(): string {
    return this.currentLang.value;
  }

  setLanguage(lang: string) {
    if (this.translations[lang]) {
      this.currentLang.next(lang);
    }
  }

  translate(key: string, params?: { [key: string]: string }): string {
    const lang = this.currentLang.value;
    let translation = this.translations[lang]?.[key] || this.translations['en'][key] || key;

    if (params) {
      Object.keys(params).forEach((param) => {
        translation = translation.replace(`{{${param}}}`, params[param]);
      });
    }

    return translation;
  }

  onLanguageChange() {
    return this.currentLang.asObservable();
  }

  getAvailableLanguages(): string[] {
    return Object.keys(this.translations);
  }
}
