import { Component, OnInit } from '@angular/core';
import { Product } from './Product-interface/product.interface';
import { ProductService } from 'src/app/services/product.service';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ProductRecord } from './Product-interface/product-record.interface';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ProductFormModalComponent } from './modals/product-form-modal/product-form-modal.component';
import { ProductDetailsModalComponent } from './modals/product-details-modal/product-details-modal.component';
import { DeleteConfirmationModalComponent } from './modals/delete-confirmation-modal/delete-confirmation-modal.component';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-shop-page',
  templateUrl: './shop-page.component.html',
  styleUrls: ['./shop-page.component.css']
})
export class ShopPageComponent implements OnInit {
  products: ProductRecord[] = [];
  filteredProducts: ProductRecord[] = [];
  searchQuery: string = '';
  selectedCategory: string = '';
  categories: string[] = ['Footwear', 'Clothing', 'Accessories', 'Electronics', 'Home & Kitchen', 'Beauty & Personal Care', 'Sports & Outdoors', 'Toys & Games'];
  selectedProduct: ProductRecord | null = null;
  editingProduct: ProductRecord | null = null;
  showProductFormModal: boolean = false;

  constructor(private productService: ProductService, private modalService: NgbModal, private changeDetectorRef: ChangeDetectorRef) { }

  openProductFormModal(product: ProductRecord | null = null) {
    const modalRef = this.modalService.open(ProductFormModalComponent);
    modalRef.componentInstance.product = product;

    modalRef.result.then((result: ProductRecord) => {
      if (product) {
        // Update existing product
        this.productService.updateProduct(result).subscribe({
          next: (updatedProduct) => {
            const index = this.products.findIndex(p => p.id === updatedProduct.id);
            if (index !== -1) {
              this.products[index] = updatedProduct;
              this.filterProducts();
              alert('Product updated successfully');
            }
          },
          error: (error) => {
            console.error('Error updating product:', error);
          }
        });
      } else {
        // Create new product
        this.productService.newProduct(result).subscribe({
          next: (newProduct) => {
            this.products.push(newProduct);
            this.filterProducts();
            alert('Product added successfully');
          },
          error: (error) => {
            console.error('Error adding product:', error);
          }
        });
      }
    }).catch((error) => {
      console.log('Modal dismissed:', error);
    });
  }

  openProductDetailsModal(product: ProductRecord) {
    const modalRef = this.modalService.open(ProductDetailsModalComponent);
    modalRef.componentInstance.product = product;

    modalRef.result.then((result: ProductRecord) => {
      // Handle any actions after the modal is closed, if needed
    }).catch((error) => {
      console.log('Modal dismissed:', error);
    });
  }

  openProductDeleteModal(product: ProductRecord) {
    const modalRef = this.modalService.open(DeleteConfirmationModalComponent);
    modalRef.componentInstance.product = product;

    modalRef.result.then((result: ProductRecord) => {
      // Handle any actions after the modal is closed, if needed
      this.onProductDeleteClicked(result);
    }).catch((error) => {
      console.log('Modal dismissed:', error);
    });
  }


  ngOnInit(): void {
    this.loadProducts();
    console.log('ShopPageComponent initialized');
    }

    loadProducts(): void {
    // 1. Log immediately before calling the service method
    console.log('--- Debug: About to call the product service getProducts() method ---');

    // 2. Store the returned Observable in a variable
    const productsObservable$ = this.productService.getProducts();

    // 3. Log the Observable variable directly
    console.log('--- Debug: Captured returned Observable variable structure: ---', productsObservable$);

    // 4. Subscribe using the modern Observer-Object approach
    productsObservable$.subscribe({
      next: (data: ProductRecord[]) => {
        // Log successful resolution stream
        console.log('--- Debug: Next callback triggered. Data received successfully: ---', data);
        
        this.products = data;
        this.filteredProducts = data;
      },
      error: (error) => {
        // Log precise error payload channel
        console.error('--- Debug: Error callback triggered. Detailed network payload: ---', error);
      }
    });
  }

  
  contactForm: { name: string; email: string; message: string } = {
    name: '',
    email: '',
    message: ''
  };

  isSubmitting: boolean = false;
  onSendMessage(): void {
    if (!this.contactForm.name || !this.contactForm.email || !this.contactForm.message) {
      alert('Please fill in all fields.');
      return;
    }

    this.isSubmitting = true;

    setTimeout(() => {
      this.isSubmitting = false;
      alert('Message sent successfully!');
      this.contactForm = { name: '', email: '', message: '' };
    }, 2000);
    
  }
  resetForm() {
    this.contactForm = { name: '', email: '', message: '' };
  }

  onProductClicked(product: ProductRecord) {
    console.log('Product clicked:', product);
  }

  onViewProductDetails(product: ProductRecord): void{
    this.selectedProduct = product;
    this.changeDetectorRef.detectChanges(); // Ensure the view updates before scrolling
    document.getElementById('product-details')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  scrollToProducts() {

    this.selectedProduct = null; // Reset selected product when scrolling to products

    const productSection = document.getElementById('products');
    if (productSection) {
      productSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  filterProducts() {
    this.filteredProducts = this.products.filter(product => {
      const matchesSearch = product.productName.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesCategory = this.selectedCategory ? product.category === this.selectedCategory : true;
      return matchesSearch && matchesCategory;
    }); 
  }

  productForm = new FormGroup({
    productName: new FormControl('', [Validators.required, Validators.minLength(3)]),
    productImage: new FormControl('', [Validators.required]),
    price: new FormControl(null, [Validators.required, Validators.min(0)]),
    category: new FormControl('', [Validators.required]),
    rating: new FormControl(null, [Validators.required, Validators.min(0), Validators.max(5)]),
    discount: new FormControl(null, [Validators.min(0), Validators.max(100)])
  });

  editProduct(product: ProductRecord) {
    this.editingProduct = product;
    
    this.changeDetectorRef.detectChanges(); // Ensure the view updates before scrolling
    document.getElementById('product-edit')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

    
    this.productForm.setValue({
      productName: product.productName,
      productImage: product.productImage,
      price: product.price,
      category: product.category,
      rating: product.rating,
      discount: product.discount ?? null
    });
  }


  onSubmit() {
    if (this.productForm.invalid) {
      return;
    }

    console.log('Editing product:', this.editingProduct);
    console.log('Form values:', this.productForm.value);
    console.log('Form valid:', this.productForm.valid);

    if (this.editingProduct) {
      const updatedProduct: ProductRecord ={ ...this.editingProduct, ...this.productForm.value };
      console.log('Sending update request:', updatedProduct);
      this.productService.updateProduct(updatedProduct).subscribe({
        
        next: (product) => {
          console.log('Product updated successfully:', product);
          const index = this.products.findIndex(p => p.id === this.editingProduct?.id);
          if (index !== -1) {
            this.products[index] = product;
            this.filterProducts();
          }
          this.editingProduct = null;
          this.productForm.reset();
        },
        error: (error) => {
          console.error('Error updating product:', error);
        }
      });
    
    } else {
      const newProduct: Product = this.productForm.value;
      this.productService.newProduct(newProduct).subscribe({
        next: (product) => {
          console.log('Product added successfully:', product);
          this.products.push(product);
          this.filterProducts();
          this.productForm.reset();
        },
        error: (error) => {
          console.error('Error adding product:', error);
        }
      });
    }
  }

  cancelEdit(){
    this.editingProduct = null;
    this.productForm.reset();
  }

  onProductDeleteClicked(product: ProductRecord) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(product.id).subscribe({
        next: () => {
          console.log('Product deleted successfully', product);
          this.products = this.products.filter(p => p.id !== product.id);
          this.filterProducts();
        },
        error: (error) => {
          console.error('Error deleting product:', error);
        }
      });
    }
  }



 
}
