import { Component, OnInit } from '@angular/core';
import { Product } from './Product-interface/product.interface';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-shop-page',
  templateUrl: './shop-page.component.html',
  styleUrls: ['./shop-page.component.css']
})
export class ShopPageComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchQuery: string = '';
  selectedCategory: string = '';
  categories: string[] = ['Footwear', 'Clothing', 'Accessories', 'Electronics', 'Home & Kitchen', 'Beauty & Personal Care', 'Sports & Outdoors', 'Toys & Games'];

  

  constructor(private productService: ProductService) { }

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
      next: (data: Product[]) => {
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

  onProductClicked(product: Product) {
    console.log('Product clicked:', product);
  }

  scrollToProducts() {
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
    console.log('Scroll to products section');
  }

  filterProducts() {
    this.filteredProducts = this.products.filter(product => {
      const matchesSearch = product.productName.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesCategory = this.selectedCategory ? product.category === this.selectedCategory : true;
      return matchesSearch && matchesCategory;
    });
  }

 
}
