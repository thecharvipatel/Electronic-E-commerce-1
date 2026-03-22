import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryService, Category } from '../../services/category.service';

@Component({
  selector: 'app-admin-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admin-container">
      <div class="header">
        <h2>Manage Categories</h2>
        <button class="btn-add" (click)="showForm = !showForm">
          {{ showForm ? 'Close' : 'Add New Category' }}
        </button>
      </div>

      <!-- Add/Edit Form -->
      <div *ngIf="showForm" class="form-card">
        <h3>{{ isEditing ? 'Edit' : 'Add' }} Category</h3>
        <form (submit)="onSubmit()">
          <div class="form-group">
            <label>Category Name</label>
            <input type="text" name="name" [(ngModel)]="category.name" required>
          </div>
          <div class="form-group">
            <label>Description</label>
            <textarea name="description" [(ngModel)]="category.description"></textarea>
          </div>
          <div class="form-group">
            <label>Image</label>
            <input type="file" (change)="onFileSelected($event)">
          </div>
          <button type="submit" class="btn-primary">{{ isEditing ? 'Update' : 'Save' }} Category</button>
        </form>
      </div>

      <!-- Categories List -->
      <div class="list-card">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let cat of categories">
              <td>
                <img [src]="'http://localhost:5000/uploads/' + cat.image" class="thumb" *ngIf="cat.image">
              </td>
              <td>{{ cat.name }}</td>
              <td>{{ cat.description }}</td>
              <td>
                <button class="btn-edit" (click)="editCategory(cat)">Edit</button>
                <button class="btn-delete" (click)="deleteCategory(cat._id)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .admin-container { padding: 2rem; background: #080808; min-height: 100vh; color: #fff; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
    .form-card { background: #111; padding: 2rem; border-radius: 15px; margin-bottom: 2rem; border: 1px solid #222; }
    .list-card { background: #111; border-radius: 15px; overflow: hidden; border: 1px solid #222; }
    .admin-table { width: 100%; border-collapse: collapse; }
    th, td { padding: 1.2rem; text-align: left; border-bottom: 1px solid #222; }
    .thumb { width: 50px; height: 50px; object-fit: cover; border-radius: 5px; }
    .btn-add { background: #00d2ff; color: #000; border: none; padding: 0.7rem 1.5rem; border-radius: 8px; cursor: pointer; font-weight: 600; }
    .btn-edit { color: #00d2ff; background: none; border: 1px solid #00d2ff; padding: 0.4rem 1rem; border-radius: 5px; margin-right: 0.5rem; cursor: pointer; }
    .btn-delete { color: #ff4d4d; background: none; border: 1px solid #ff4d4d; padding: 0.4rem 1rem; border-radius: 5px; cursor: pointer; }
    .form-group { margin-bottom: 1.5rem; }
    label { display: block; margin-bottom: 0.5rem; color: #aaa; }
    input, textarea { width: 100%; background: #222; border: 1px solid #333; color: #fff; padding: 0.8rem; border-radius: 8px; }
    .btn-primary { background: #00d2ff; color: #000; border: none; padding: 0.8rem 2rem; border-radius: 8px; cursor: pointer; font-weight: 600; width: 100%; }
  `]
})
export class AdminCategoriesComponent implements OnInit {
  private categoryService = inject(CategoryService);
  
  categories: Category[] = [];
  showForm = false;
  isEditing = false;
  category: any = { name: '', description: '' };
  selectedFile: File | null = null;

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.categoryService.getCategories().subscribe(data => this.categories = data);
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  onSubmit() {
    const formData = new FormData();
    formData.append('name', this.category.name);
    formData.append('description', this.category.description);
    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    if (this.isEditing) {
      this.categoryService.updateCategory(this.category._id, formData).subscribe(() => {
        this.resetForm();
        this.loadCategories();
      });
    } else {
      this.categoryService.addCategory(formData).subscribe(() => {
        this.resetForm();
        this.loadCategories();
      });
    }
  }

  editCategory(cat: Category) {
    this.showForm = true;
    this.isEditing = true;
    this.category = { ...cat };
  }

  deleteCategory(id: string) {
    if (confirm('Are you sure? This might affect products using this category.')) {
      this.categoryService.deleteCategory(id).subscribe(() => this.loadCategories());
    }
  }

  resetForm() {
    this.showForm = false;
    this.isEditing = false;
    this.category = { name: '', description: '' };
    this.selectedFile = null;
  }
}
