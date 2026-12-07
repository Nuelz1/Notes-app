import { Component, OnInit, Input } from '@angular/core';
import { ProductRecord } from '../../Product-interface/product-record.interface';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import {NgbActiveModal} from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-product-form-modal',
  templateUrl: './product-form-modal.component.html',
  styleUrls: ['./product-form-modal.component.css']
})
export class ProductFormModalComponent implements OnInit {

@Input() product: ProductRecord | null = null;
 
   productForm = new FormGroup({
    productName: new FormControl('', [Validators.required, Validators.minLength(3)]),
    productImage: new FormControl('', [Validators.required]),
    price: new FormControl(null, [Validators.required, Validators.min(0)]),
    category: new FormControl('', [Validators.required]),
    rating: new FormControl(null, [Validators.required, Validators.min(0), Validators.max(5)]),
    discount: new FormControl(null, [Validators.min(0), Validators.max(100)])
  });

  ngOnInit(): void {
    if (this.product) {
      this.productForm.setValue({
        productName: this.product.productName,
        productImage: this.product.productImage,
        price: this.product.price,
        category: this.product.category,
        rating: this.product.rating,
        discount: this.product.discount ?? null
      });
    }
  }

  onSubmit() {
    if (this.productForm.invalid) {
      return;
    }

    if (this.product) {
      const updatedProduct: ProductRecord = {
        ...this.product,
        ...this.productForm.value
      };
      this.activeModal.close(updatedProduct);   
    } else {
      const newProduct: ProductRecord = {
        ...this.productForm.value
      };
      this.activeModal.close(newProduct);   
    }
   
  }
  onCancel() {
    this.activeModal.dismiss();
  }

  constructor(private activeModal: NgbActiveModal) { }

  

}
