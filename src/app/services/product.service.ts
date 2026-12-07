import { Injectable } from '@angular/core';
import { Product } from '../pages/shop-page/Product-interface/product.interface';
import {HttpClient} from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductRecord } from '../pages/shop-page/Product-interface/product-record.interface';


@Injectable({ 
  providedIn: 'root'
})
export class ProductService {
  getProducts(): Observable<ProductRecord[]>{
    return this.http.get<ProductRecord[]>('/api/products');
  }

  newProduct(product: Product): Observable<ProductRecord> {
    return this.http.post<ProductRecord>('/api/products', product);  
  }
  updateProduct(product: ProductRecord): Observable<ProductRecord> {
    return this.http.put<ProductRecord>(`/api/products/${product.id}`, product);
  } 

  deleteProduct(productId: number): Observable<void> {
    return this.http.delete<void>(`/api/products/${productId}`);
  }

  constructor(private http: HttpClient) { }
}
