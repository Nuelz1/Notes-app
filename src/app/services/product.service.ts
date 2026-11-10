import { Injectable } from '@angular/core';
import { Product } from '../pages/shop-page/Product-interface/product.interface';
import {HttpClient} from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({ 
  providedIn: 'root'
})
export class ProductService {
  getProducts(): Observable<Product[]>{
    return this.http.get<Product[]>('/assets/products.json');
  }

  constructor(private http: HttpClient) { }
}
