import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CategoryService, Category } from '../../services/category.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="form-container">
      <h2>Add New Product</h2>
      <form (submit)="onSubmit()" #productForm="ngForm">
        <div class="form-group">
          <label>Product Name</label>
          <input type="text" name="name" [(ngModel)]="product.name" required placeholder="e.g. iPhone 15 Pro">
        </div>
        
        <div class="row">
          <div class="form-group">
            <label>Category</label>
            <select name="category" [(ngModel)]="product.category" required>
              <option value="" disabled selected>Select Category</option>
              <option *ngFor="let cat of categories" [value]="cat._id">{{ cat.name }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>Price (₹)</label>
            <input type="number" name="price" [(ngModel)]="product.price" required>
          </div>
        </div>

        <div class="row">
          <div class="form-group">
            <label>Quantity in Stock</label>
            <input type="number" name="quantity" [(ngModel)]="product.quantity" required>
          </div>
          <div class="form-group">
            <label>Product Image</label>
            <input type="file" (change)="onFileSelected($event)" accept="image/*" required>
          </div>
        </div>

        <div class="form-group">
          <label>Description</label>
          <textarea name="description" [(ngModel)]="product.description" rows="4" required></textarea>
        </div>

        <button type="submit" class="btn-primary" [disabled]="!productForm.valid || !selectedFile">
          Add Product
        </button>
      </form>
    </div>
  `,
  styles: [`
    .form-container {
      max-width: 800px;
      background: #1a1a1a;
      padding: 2.5rem;
      border-radius: 15px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.5);
    }
    h2 {
      margin-bottom: 2rem;
      color: #fff;
    }
    .row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
    }
    .btn-primary {
      width: 100%;
      margin-top: 1rem;
    }
  `]
})
export class AddProductComponent implements OnInit {
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);

  categories: Category[] = [];
  product = { name: '', category: '', quantity: 0, price: 0, description: '', image: '' };
  selectedFile: File | null = null;

  constructor(private router: Router) {}

  ngOnInit() {
    this.categoryService.getCategories().subscribe(data => {
      this.categories = data;
    });
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  onSubmit() {
    const formData = new FormData();
    formData.append('name', this.product.name);
    formData.append('category', this.product.category);
    formData.append('price', this.product.price.toString());
    formData.append('quantity', this.product.quantity.toString());
    formData.append('description', this.product.description);
    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.productService.addProduct(formData).subscribe({
      next: (res) => {
        alert('Product added successfully!');
        this.router.navigate(['/admin/manage-products']);
      },
      error: (err) => {
        console.error(err);
        alert('Error adding product');
      }
    });
  }
}
