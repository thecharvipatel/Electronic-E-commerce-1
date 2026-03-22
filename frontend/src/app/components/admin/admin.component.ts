import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  template: `
    <div class="admin-container">
      <aside class="sidebar">
        <h3>Admin Panel</h3>
        <nav>
          <a routerLink="/admin/dashboard" routerLinkActive="active">Dashboard</a>
          <a routerLink="/admin/add-product" routerLinkActive="active">Add Product</a>
          <a routerLink="/admin/manage-products" routerLinkActive="active">Manage Products</a>
          <a routerLink="/admin/categories" routerLinkActive="active">Categories</a>
          <a routerLink="/admin/orders" routerLinkActive="active">Orders</a>
        </nav>
      </aside>
      <main class="content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .admin-container {
      display: flex;
      min-height: 90vh;
    }
    .sidebar {
      width: 250px;
      background: #111;
      padding: 2rem;
      border-right: 1px solid rgba(255, 255, 255, 0.05);
    }
    .sidebar h3 {
      margin-bottom: 2rem;
      color: #00d2ff;
    }
    .sidebar nav a {
      display: block;
      padding: 1rem;
      color: #fff;
      text-decoration: none;
      border-radius: 8px;
      margin-bottom: 0.5rem;
      transition: 0.3s;
    }
    .sidebar nav a:hover, .sidebar nav a.active {
      background: rgba(0, 210, 255, 0.1);
      color: #00d2ff;
    }
    .content {
      flex: 1;
      padding: 3rem;
      background: #0f0f0f;
    }
  `]
})
export class AdminComponent {}
