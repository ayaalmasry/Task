import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private baseUrl = 'mock/';
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getProducts(): Observable<any> {
    return this.http
      .get<any>(`${this.baseUrl}products.json`)
      .pipe(map((response) => response.products || []));
  }

  getAllProducts(): Observable<any> {
    return this.http
      .get<any>(`${this.baseUrl}allproducts.json`)
      .pipe(map((response) => response.allproducts || []));
  }

  getProductsByCategory(category: string, excludeProductId?: string): Observable<any[]> {
    return this.getProducts().pipe(
      map((products) => {
        // if (!Array.isArray(products)) {

        //   return [];
        // }

        let filtered = products.filter(
          (product: { category: string }) => product && product.category === category
        );

        if (excludeProductId) {
          filtered = filtered.filter((product: { id: string }) => product.id !== excludeProductId);
        }

        return filtered.slice(0, 4);
      }),
      catchError((error) => {
        console.log(error);
        return of([]);
      })
    );
  }
  searchProducts(query: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/allproducts`).pipe(
      map((products) => {
        return products.filter(
          (product) =>
            product.title.toLowerCase().includes(query.toLowerCase()) ||
            product.description.toLowerCase().includes(query.toLowerCase()) ||
            product.category.toLowerCase().includes(query.toLowerCase())
        );
      })
    );
  }

  addProduct(newProduct: any): Observable<boolean> {
    return new Observable((observer) => {
      this.getProducts().subscribe((products) => {
        try {
          const updatedProducts = [...products, newProduct];

          // هنا تحتاج لتحديث الملف - انظر الطرق أدناه
          this.updateLocalJsonFile(updatedProducts).subscribe((success) => {
            observer.next(success);
            observer.complete();
          });
        } catch (error) {
          console.error('Error adding product:', error);
          observer.next(false);
          observer.complete();
        }
      });
    });
  }
  private updateLocalJsonFile(products: any[]): Observable<boolean> {
    return new Observable((observer) => {
      try {
        // الطريقة 1: استخدام localStorage كبديل مؤقت
        localStorage.setItem('products_data', JSON.stringify(products));

        // الطريقة 2: يمكنك استخدام service worker أو طرق أخرى
        this.saveToJsonFile(products);

        observer.next(true);
        observer.complete();
      } catch (error) {
        console.error('Error updating JSON file:', error);
        observer.next(false);
        observer.complete();
      }
    });
  }

  // دالة مساعدة للحفظ (نظرية - تحتاج لتطبيق حسب بيئة العمل)
  private saveToJsonFile(data: any): void {
    // هذه دالة نظرية، التطبيق الفعلي يعتمد على بيئة العمل
    console.log('Data to save:', JSON.stringify(data, null, 2));
  }
  login(email: string, name: string): Observable<any> {
    return this.http.get<{ users: any[] }>(`${this.baseUrl}user.json`).pipe(
      map((response) => {
        if (!response || !Array.isArray(response.users)) {
          return {
            success: false,
            message: 'خطأ',
          };
        }

        const users = response.users;

        let foundUser = null;

        for (const user of users) {
          try {
            const userEmail = user.email;
            const userName = user.name;

            if (!userEmail || !userName) {
              continue;
            }

            const emailMatch = userEmail.toLowerCase().trim() === email.toLowerCase().trim();
            const nameMatch = userName.toLowerCase().trim() === name.toLowerCase().trim();

            if (emailMatch && nameMatch) {
              foundUser = user;
              break;
            }
          } catch (error) {
            console.log(error);
            continue;
          }
        }

        if (foundUser) {
          const token = this.generateMockToken(foundUser);
          this.saveUserToLocalStorage(foundUser, token);

          return {
            success: true,
            user: {
              id: foundUser.id,
              name: foundUser.name,
              email: foundUser.email,
              role: foundUser.role,
            },
            token: token,
            message: 'تم تسجيل الدخول بنجاح',
            isAdmin: foundUser.role === 'admin',
          };
        } else {
          return {
            success: false,
            message: 'البريد الإلكتروني أو الاسم غير صحيح',
          };
        }
      }),
      catchError((error) => {
        return of({
          success: false,
          message: 'حدث خطأ في الاتصال بالخادم. حاول مرة أخرى.',
        });
      })
    );
  }

  generateMockToken(user: any): string {
    const tokenData = {
      userId: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
      timestamp: Date.now(),
      exp: Date.now() + 24 * 60 * 60 * 1000,
    };
    return btoa(JSON.stringify(tokenData));
  }

  saveUserToLocalStorage(user: any, token: string): void {
    try {
      const userData = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      };

      localStorage.setItem('currentUser', JSON.stringify(userData));
      localStorage.setItem('auth_token', token);
      localStorage.setItem('login_timestamp', Date.now().toString());
    } catch (error) {
      console.error(error);
    }
  }

  // dashboardService
  initializeLocalStorage() {
    const existingData = localStorage.getItem('allProductsData');
    if (!existingData) {
      this.http.get<any>(`${this.baseUrl}allproducts.json`).subscribe({
        next: (data) => {
          localStorage.setItem('allProductsData', JSON.stringify(data));
        },
        error: (error) => {
          console.error(error);
        },
      });
    }
  }

  deleteProduct(productId: string): Observable<boolean> {
    return new Observable((observer) => {
      try {
        const storedData = localStorage.getItem('allProductsData');
        if (storedData) {
          const data = JSON.parse(storedData);
          const updatedProducts = data.allproducts.filter(
            (product: any) => product.id !== productId
          );

          data.allproducts = updatedProducts;
          localStorage.setItem('allProductsData', JSON.stringify(data));

          observer.next(true);
        } else {
          observer.next(false);
        }
        observer.complete();
      } catch (error) {
        console.error(error);
        observer.next(false);
        observer.complete();
      }
    });
  }

  createBook(order: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/orders`, order);
  }
}
