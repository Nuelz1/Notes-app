import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { Product } from '../Product-interface/product.interface';
import { ProductRecord } from '../Product-interface/product-record.interface';


@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})

export class ProductCardComponent implements OnInit {

  @Input() product: ProductRecord;

  @Output() productDetailsModalClicked = new EventEmitter<ProductRecord>();

  viewDetailsModal(): void{
    this.productDetailsModalClicked.emit(this.product)
  }

  @Output() productClicked = new EventEmitter<ProductRecord>();

  addToCart(): void{
    this.productClicked.emit(this.product)
  }

  @Output() productEditModalClicked = new EventEmitter<ProductRecord>();

  editProductModal(): void{
    this.productEditModalClicked.emit(this.product)
  }

  @Output() productDetailsClicked = new EventEmitter<ProductRecord>();

  viewDetails(): void{
    this.productDetailsClicked.emit(this.product)
  }

  @Output() productEditClicked = new EventEmitter<ProductRecord>();

  editProduct(): void{
    this.productEditClicked.emit(this.product)
  }

  @Output() productDeleteClicked = new EventEmitter<ProductRecord>();

  deleteProduct(): void{
    this.productDeleteClicked.emit(this.product)
  }
  @Output() productDeleteModalClicked = new EventEmitter<ProductRecord>();

  deleteProductModal():void{
    this.productDeleteModalClicked.emit(this.product)
  }
  constructor() { }

  ngOnInit(): void {
  }

}
