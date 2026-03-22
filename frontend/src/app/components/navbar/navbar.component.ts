import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule, AsyncPipe, NgIf } from '@angular/common';


@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule, AsyncPipe, NgIf],
  template: `
    <nav class="navbar">
      <div class="logo" routerLink="/">ELECTRO</div>
      <div class="nav-links">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a>
        <a routerLink="/shop" routerLinkActive="active">Shop</a>
        <a *ngIf="authService.isAdmin()" routerLink="/admin" routerLinkActive="active">Admin</a>
      </div>
      <div class="nav-auth">
        <ng-container *ngIf="!authService.isLoggedIn()">
           <a routerLink="/login" class="login-link">Login</a>
        </ng-container>
        <ng-container *ngIf="authService.isLoggedIn()">
           <span class="user-email">{{ (authService.currentUser$ | async)?.email }}</span>
           <button (click)="authService.logout()" class="logout-btn">Logout</button>
        </ng-container>
        <i class="cart-icon" routerLink="/cart">🛒</i>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 5%;
      background: rgba(15, 15, 15, 0.8);
      backdrop-filter: blur(10px);
      position: sticky;
      top: 0;
      z-index: 1000;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    .logo {
      font-size: 1.8rem;
      font-weight: 800;
      color: #00d2ff;
      cursor: pointer;
      letter-spacing: 2px;
    }
    .nav-links {
      display: flex;
      gap: 2rem;
    }
    .nav-links a, .login-link {
      color: #fff;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s;
      opacity: 0.8;
    }
    .nav-links a:hover, .nav-links a.active, .login-link:hover {
      color: #00d2ff;
      opacity: 1;
    }
    .nav-auth {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }
    .user-email {
      font-size: 0.9rem;
      color: #aaa;
    }
    .logout-btn {
      background: transparent;
      border: 1px solid #ff4d4d;
      color: #ff4d4d;
      padding: 0.4rem 1rem;
      border-radius: 5px;
      cursor: pointer;
      font-size: 0.9rem;
    }
    .logout-btn:hover {
      background: #ff4d4d;
      color: #fff;
    }
    .cart-icon {
      cursor: pointer;
      font-size: 1.5rem;
    }
  `]
})
export class NavbarComponent {
  public authService = inject(AuthService);
}
