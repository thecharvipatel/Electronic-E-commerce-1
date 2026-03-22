import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { CategoryService, Category } from '../../services/category.service';
import { Product } from '../../models/product.model';


@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="shop-page">
      <div class="container">
        <aside class="sidebar">
          <h3>Categories</h3>
          <ul class="category-list">
            <li [class.active]="selectedCategory === 'All'" (click)="filterCategory('All')">All Products</li>
            <li *ngFor="let cat of categories" 
                [class.active]="selectedCategory === cat.name" 
                (click)="filterCategory(cat.name)">
              {{ cat.name }}
            </li>
          </ul>
        </aside>

        <main class="content">
          <div class="section-header">
            <h2>{{ selectedCategory === 'All' ? 'All Products' : selectedCategory }}</h2>
            <p>{{ filteredProducts.length }} items found</p>
          </div>

          <div class="product-grid" *ngIf="filteredProducts.length > 0; else noProducts">
            <div *ngFor="let product of filteredProducts" class="product-card">
              <div class="product-image">
                <img [src]="'http://localhost:5000/uploads/' + product.image" [alt]="product.name">
              </div>
              <div class="product-info">
                <span class="category">{{ getCategoryName(product) }}</span>
                <h3>{{ product.name }}</h3>
                <p class="price">₹{{ product.price }}</p>
                <button class="btn-add" (click)="addToCart(product)">Add to Cart</button>
              </div>
            </div>
          </div>
          <ng-template #noProducts>
            <div class="empty-state">
              <p>No products found in this category.</p>
            </div>
          </ng-template>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .shop-page { padding: 4rem 0; background: #080808; min-height: 100vh; color: #fff; }
    .container { display: grid; grid-template-columns: 250px 1fr; gap: 3rem; max-width: 1200px; margin: 0 auto; padding: 0 1rem; }
    
    .sidebar { position: sticky; top: 100px; height: fit-content; }
    .sidebar h3 { font-size: 1.5rem; margin-bottom: 1.5rem; color: #00d2ff; }
    .category-list { list-style: none; padding: 0; }
    .category-list li { padding: 0.8rem 1rem; cursor: pointer; color: #aaa; transition: 0.3s; border-radius: 8px; margin-bottom: 0.5rem; }
    .category-list li:hover { background: rgba(255,255,255,0.05); color: #fff; }
    .category-list li.active { background: #00d2ff; color: #000; font-weight: 600; }

    .section-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 2rem; border-bottom: 1px solid #222; padding-bottom: 1rem; }
    .section-header h2 { font-size: 2rem; }
    .section-header p { color: #888; }

    .product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 2rem; }
    .product-card { background: #111; border-radius: 20px; overflow: hidden; transition: 0.4s; border: 1px solid #222; }
    .product-card:hover { transform: translateY(-10px); border-color: #00d2ff; }
    .product-image { height: 250px; background: #1a1a1a; display: flex; align-items: center; justify-content: center; overflow: hidden; }
    .product-image img { width: 100%; height: 100%; object-fit: cover; }
    .product-info { padding: 1.5rem; }
    .category { color: #00d2ff; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 1px; }
    h3 { margin: 0.5rem 0; font-size: 1.2rem; }
    .price { font-size: 1.3rem; font-weight: 700; color: #fff; margin-bottom: 1rem; }
    .btn-add { width: 100%; background: #00d2ff; color: #000; border: none; padding: 0.8rem; border-radius: 10px; font-weight: 600; cursor: pointer; transition: 0.3s; }
    .btn-add:hover { background: #00a8cc; }

    .empty-state { text-align: center; padding: 4rem; color: #888; }

    @media (max-width: 768px) {
      .container { grid-template-columns: 1fr; }
      .sidebar { position: static; margin-bottom: 2rem; }
      .category-list { display: flex; overflow-x: auto; gap: 1rem; padding-bottom: 1rem; }
      .category-list li { white-space: nowrap; margin-bottom: 0; }
    }
  `]
})
export class ShopComponent implements OnInit {
  private productService = inject(ProductService);
  private cartService = inject(CartService);
  private categoryService = inject(CategoryService);

  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: Category[] = [];
  selectedCategory = 'All';

  ngOnInit() {
    this.productService.getProducts().subscribe(data => {
      this.products = data;
      this.filteredProducts = data;
    });
    this.categoryService.getCategories().subscribe(data => {
      this.categories = data;
    });
  }


  filterCategory(category: string) {
    this.selectedCategory = category;
    if (category === 'All') {
      this.filteredProducts = this.products;
    } else {
      this.filteredProducts = this.products.filter(p => {
        const catName = (p.category as any)?.name || p.category;
        return catName === category;
      });
    }
  }


  getCategoryName(product: any): string {
    if (typeof product.category === 'object') {
      return product.category.name;
    }
    return product.category;
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
    alert(`${product.name} added to cart!`);
  }
}
