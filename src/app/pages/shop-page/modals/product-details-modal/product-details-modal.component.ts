import { Component, OnInit, Input } from '@angular/core';
import { ProductRecord } from '../../Product-interface/product-record.interface';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-product-details-modal',
  templateUrl: './product-details-modal.component.html',
  styleUrls: ['./product-details-modal.component.css']
})
export class ProductDetailsModalComponent implements OnInit {




  @Input() product: ProductRecord | undefined;

  closeModal() {
    this.activeModal.dismiss();
  }

    constructor(private activeModal: NgbActiveModal) { }

    

    ngOnInit(): void {
    }

}
