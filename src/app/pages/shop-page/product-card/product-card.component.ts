import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { Product } from '../Product-interface/product.interface';


@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})

export class ProductCardComponent implements OnInit {

  @Input() product: Product;

  @Output() productClicked = new EventEmitter<Product>();

  addToCart(): void{
    this.productClicked.emit(this.product)
  }
  constructor() { }

  ngOnInit(): void {
  }

}
