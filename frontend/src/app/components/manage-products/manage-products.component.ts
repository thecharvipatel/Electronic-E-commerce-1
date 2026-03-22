import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CategoryService, Category } from '../../services/category.service';

@Component({
  selector: 'app-manage-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admin-container">
      <div class="header">
        <h2>Manage Products</h2>
      </div>

      <!-- Edit Form -->
      <div *ngIf="showEditForm" class="form-card">
        <h3>Edit Product</h3>
        <form (submit)="onUpdate()">
          <div class="form-group">
            <label>Product Name</label>
            <input type="text" name="name" [(ngModel)]="selectedProduct.name" required>
          </div>
          <div class="form-group">
            <label>Category</label>
            <select name="category" [(ngModel)]="selectedProduct.category" required>
              <option *ngFor="let cat of categories" [value]="cat._id">{{ cat.name }}</option>
            </select>
          </div>
          <div class="row">
            <div class="form-group">
              <label>Price (₹)</label>
              <input type="number" name="price" [(ngModel)]="selectedProduct.price" required>
            </div>
            <div class="form-group">
              <label>Quantity</label>
              <input type="number" name="quantity" [(ngModel)]="selectedProduct.quantity" required>
            </div>
          </div>
          <div class="form-group">
            <label>Description</label>
            <textarea name="description" [(ngModel)]="selectedProduct.description" required></textarea>
          </div>
          <div class="form-group">
            <label>Image (Leave blank to keep current)</label>
            <input type="file" (change)="onFileSelected($event)">
          </div>
          <div class="form-actions">
            <button type="submit" class="btn-primary">Update Product</button>
            <button type="button" class="btn-secondary" (click)="showEditForm = false">Cancel</button>
          </div>
        </form>
      </div>

      <!-- Products List -->
      <div class="list-card">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let p of products">
              <td>
                <img [src]="'http://localhost:5000/uploads/' + p.image" class="thumb" *ngIf="p.image">
              </td>
              <td>{{ p.name }}</td>
              <td>{{ getCategoryName(p) }}</td>
              <td>₹{{ p.price }}</td>
              <td>{{ p.quantity }}</td>
              <td>
                <button class="btn-edit" (click)="onEdit(p)">Edit</button>
                <button class="btn-delete" (click)="onDelete(p._id)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .admin-container { padding: 2rem; background: #080808; min-height: 100vh; color: #fff; }
    .header { margin-bottom: 2rem; }
    .form-card { background: #111; padding: 2rem; border-radius: 15px; margin-bottom: 2rem; border: 1px solid #222; }
    .list-card { background: #111; border-radius: 15px; overflow: hidden; border: 1px solid #222; }
    .admin-table { width: 100%; border-collapse: collapse; }
    th, td { padding: 1.2rem; text-align: left; border-bottom: 1px solid #222; }
    .thumb { width: 50px; height: 50px; object-fit: cover; border-radius: 5px; }
    .btn-edit { color: #00d2ff; background: none; border: 1px solid #00d2ff; padding: 0.4rem 1rem; border-radius: 5px; margin-right: 0.5rem; cursor: pointer; }
    .btn-delete { color: #ff4d4d; background: none; border: 1px solid #ff4d4d; padding: 0.4rem 1rem; border-radius: 5px; cursor: pointer; }
    .form-group { margin-bottom: 1.5rem; }
    .row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    label { display: block; margin-bottom: 0.5rem; color: #aaa; }
    input, textarea, select { width: 100%; background: #222; border: 1px solid #333; color: #fff; padding: 0.8rem; border-radius: 8px; }
    .form-actions { display: flex; gap: 1rem; }
    .btn-primary { background: #00d2ff; color: #000; border: none; padding: 0.8rem 2rem; border-radius: 8px; cursor: pointer; font-weight: 600; flex: 1; }
    .btn-secondary { background: transparent; color: #fff; border: 1px solid #444; padding: 0.8rem 2rem; border-radius: 8px; cursor: pointer; flex: 1; }
  `]
})
export class ManageProductsComponent implements OnInit {
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);

  products: any[] = [];
  categories: Category[] = [];
  showEditForm = false;
  selectedProduct: any = {};
  selectedFile: File | null = null;

  ngOnInit() {
    this.loadProducts();
    this.categoryService.getCategories().subscribe(data => this.categories = data);
  }

  loadProducts() {
    this.productService.getProducts().subscribe(data => this.products = data);
  }

  getCategoryName(product: any): string {
    return product.category?.name || 'Uncategorized';
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  onEdit(product: any) {
    this.selectedProduct = { ...product, category: product.category?._id || product.category };
    this.showEditForm = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onUpdate() {
    const formData = new FormData();
    formData.append('name', this.selectedProduct.name);
    formData.append('category', this.selectedProduct.category);
    formData.append('price', this.selectedProduct.price.toString());
    formData.append('quantity', this.selectedProduct.quantity.toString());
    formData.append('description', this.selectedProduct.description);
    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.productService.updateProduct(this.selectedProduct._id, formData).subscribe({
      next: () => {
        alert('Product updated successfully!');
        this.showEditForm = false;
        this.loadProducts();
      },
      error: (err) => alert('Error updating product: ' + err.error.message)
    });
  }

  onDelete(id: string) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe(() => this.loadProducts());
    }
  }
}
