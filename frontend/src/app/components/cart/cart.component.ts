import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService, CartItem } from '../../services/cart.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="cart-container">
      <h1>Your Shopping Cart</h1>
      
      <div *ngIf="(cartItems$ | async) as items" class="cart-content">
        <div *ngIf="items.length === 0" class="empty-cart">
          <p>Your cart is empty.</p>
          <button class="btn-primary" routerLink="/">Start Shopping</button>
        </div>

        <div *ngIf="items.length > 0">
          <table class="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let item of items">
                <td>
                  <div class="item-info">
                    <img [src]="'http://localhost:5000/uploads/' + item.image" [alt]="item.name">
                    <span>{{ item.name }}</span>
                  </div>
                </td>
                <td>₹{{ item.price }}</td>
                <td>{{ item.cartQuantity }}</td>
                <td>₹{{ item.price * item.cartQuantity }}</td>
                <td><button (click)="removeItem(item._id!)" class="btn-remove">Remove</button></td>
              </tr>
            </tbody>
          </table>

          <div class="cart-summary">
            <h3>Total: ₹{{ total }}</h3>
            <button class="btn-primary" routerLink="/checkout">Proceed to Checkout</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .cart-container { padding: 4rem 10%; }
    .cart-table { width: 100%; border-collapse: collapse; margin: 2rem 0; }
    th { text-align: left; padding: 1rem; border-bottom: 2px solid #222; }
    td { padding: 1rem; border-bottom: 1px solid #222; }
    .item-info { display: flex; align-items: center; gap: 1rem; }
    .item-info img { width: 60px; height: 60px; object-fit: cover; border-radius: 8px; }
    .cart-summary { text-align: right; margin-top: 2rem; }
    .btn-remove { background: none; border: 1px solid #ff4d4d; color: #ff4d4d; padding: 0.5rem 1rem; border-radius: 5px; cursor: pointer; }
    .btn-remove:hover { background: #ff4d4d; color: #fff; }
    .empty-cart { text-align: center; padding: 5rem; }
  `]
})
export class CartComponent implements OnInit {
  private cartService = inject(CartService);
  cartItems$ = this.cartService.cartItems$;
  total = 0;

  ngOnInit() {
    this.cartItems$.subscribe(() => {
      this.total = this.cartService.getTotal();
    });
  }

  removeItem(id: string) {
    this.cartService.removeFromCart(id);
  }
}
