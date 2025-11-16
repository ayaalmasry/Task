import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, switchMap, throwError } from 'rxjs';
import { Product } from './models/room.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) { }

  createBook(bookForm: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/book`, bookForm);
  }

 
 


  // getRooms(): Observable<Product[]> {
  //   return this.http.get<Product[]>(`${this.apiUrl}/rooms`);
  // }

  getRoomById(id: string): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/rooms?id=${id}`);
  }

  addRooms(item: any): Observable<Product[]> {
    return this.http.post<Product[]>(`${this.apiUrl}/rooms`, item);
  }

  getDataRooms(): Observable<Product[]> {
    return  this.http.get<Product[]>(`${this.apiUrl}/rooms`)
  }

}
