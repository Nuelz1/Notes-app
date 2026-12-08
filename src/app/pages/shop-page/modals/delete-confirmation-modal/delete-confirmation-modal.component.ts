import { Component, OnInit, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ProductRecord } from '../../Product-interface/product-record.interface';

  
@Component({
  selector: 'app-delete-confirmation-modal',
  templateUrl: './delete-confirmation-modal.component.html',
  styleUrls: ['./delete-confirmation-modal.component.css']
})
export class DeleteConfirmationModalComponent implements OnInit {

  @Input() product: ProductRecord | undefined;

  ondeleteModal(){
    this.activeModal.close(this.product)
  }
  onCancel(){
    this.activeModal.dismiss(this.product)
  }

  constructor(private activeModal: NgbActiveModal) { }


  ngOnInit(): void {
  }

}
