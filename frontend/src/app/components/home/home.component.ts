import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="hero">
      <div class="hero-content">
    <div class="home-container">
      <!-- Hero Section -->
      <section class="hero">
        <div class="hero-content">
          <h1>Experience the Future of <span>Electronics</span></h1>
          <p>Discover premium gadgets and cutting-edge technology at ELECTRO.</p>
          <a routerLink="/shop" class="btn-primary">Shop Now</a>
        </div>
      </section>

      <!-- Featured Products -->
      <section class="featured">
        <div class="section-header">
          <h2>Latest Arrivals</h2>
          <a routerLink="/shop" class="view-all">View All Products</a>
        </div>
        
        <div class="product-grid">
          <div *ngFor="let product of latestProducts" class="product-card">
            <div class="product-image">
              <img [src]="'http://localhost:5000/uploads/' + product.image" [alt]="product.name">
            </div>
            <div class="product-info">
              <h3>{{ product.name }}</h3>
              <p class="price">₹{{ product.price }}</p>
              <button class="btn-outline" (click)="addToCart(product)">Add to Cart</button>
            </div>
          </div>
        </div>
      </section>

    </div>
  `,
  styles: [`
    .home-container {
      background-color: #050505;
      color: #fff;
      font-family: 'Inter', sans-serif;
    }

    /* Hero Section */
    .hero {
      height: 90vh;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      background: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('/assets/hero-bg.jpg') no-repeat center center/cover;
      position: relative;
    }

    .hero-content {
      max-width: 800px;
      padding: 2rem;
    }

    .hero-content h1 {
      font-size: 4.5rem;
      margin-bottom: 1.5rem;
      line-height: 1.1;
      font-weight: 700;
    }

    .hero-content h1 span {
      color: #00d2ff; /* Accent color */
    }

    .hero-content p {
      font-size: 1.3rem;
      color: #bbb;
      margin-bottom: 2.5rem;
    }

    .btn-primary {
      background-color: #00d2ff;
      color: #050505;
      padding: 1rem 2.5rem;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      transition: background-color 0.3s ease;
      border: none;
      cursor: pointer;
      font-size: 1rem;
    }

    .btn-primary:hover {
      background-color: #00b3e6;
    }

    /* Featured Products Section */
    .featured {
      padding: 6rem 10%;
      background-color: #080808;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 3rem;
    }

    .section-header h2 {
      font-size: 2.5rem;
      color: #fff;
      font-weight: 700;
    }

    .view-all {
      color: #00d2ff;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s ease;
    }

    .view-all:hover {
      color: #00b3e6;
    }

    .product-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 2.5rem;
    }

    .product-card {
      background-color: #1a1a1a;
      border-radius: 15px;
      overflow: hidden;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      display: flex;
      flex-direction: column;
    }

    .product-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 15px 30px rgba(0, 210, 255, 0.1);
    }

    .product-image {
      height: 250px;
      overflow: hidden;
      border-bottom: 1px solid #2a2a2a;
    }

    .product-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }

    .product-card:hover .product-image img {
      transform: scale(1.05);
    }

    .product-info {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      flex-grow: 1;
    }

    .product-info h3 {
      font-size: 1.4rem;
      margin-bottom: 0.75rem;
      color: #fff;
    }

    .product-info .price {
      font-size: 1.2rem;
      color: #00d2ff;
      font-weight: 600;
      margin-bottom: 1.5rem;
    }

    .btn-outline {
      background-color: transparent;
      color: #00d2ff;
      border: 1px solid #00d2ff;
      padding: 0.8rem 1.5rem;
      border-radius: 50px;
      cursor: pointer;
      transition: background-color 0.3s ease, color 0.3s ease;
      font-weight: 500;
      align-self: flex-start;
    }

    .btn-outline:hover {
      background-color: #00d2ff;
      color: #050505;
    }

    /* CTA Section (from original, kept for completeness if not fully replaced) */
    .cta { padding: 6rem 10%; background-color: #050505; }
    .cta-card {
      background: linear-gradient(to right, #00d2ff, #3a7bd5);
      padding: 4rem;
      border-radius: 30px;
      text-align: center;
      color: #000;
    }
    .cta-card h2 { font-size: 3rem; margin-bottom: 1rem; }

    /* Responsive adjustments */
    @media (max-width: 768px) {
      .hero-content h1 {
        font-size: 3rem;
      }
      .hero-content p {
        font-size: 1rem;
      }
      .section-header {
        flex-direction: column;
        align-items: flex-start;
      }
      .section-header h2 {
        margin-bottom: 1rem;
      }
      .featured, .cta {
        padding: 4rem 5%;
      }
      .cta-card {
        padding: 2rem;
      }
      .cta-card h2 {
        font-size: 2rem;
      }
    }

    @media (max-width: 480px) {
      .hero-content h1 {
        font-size: 2.5rem;
      }
      .btn-primary {
        padding: 0.8rem 2rem;
      }
      .product-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class HomeComponent implements OnInit {
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  latestProducts: Product[] = [];

  ngOnInit() {
    this.productService.getProducts().subscribe(data => {
      this.latestProducts = data.slice(0, 4);
    });
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
    alert(`${product.name} added to cart!`); // Simple feedback
  }
}
