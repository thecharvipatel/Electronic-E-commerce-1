import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { OrderService } from '../../services/order.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="checkout-container">
      <div class="checkout-form">
        <h2>Shipping Information</h2>
        <form (submit)="placeOrder()">
          <label>Full Name</label>
          <input type="text" name="name" [(ngModel)]="shipping.name" required>
          
          <label>Address</label>
          <textarea name="address" [(ngModel)]="shipping.address" required></textarea>
          
          <div class="row">
            <div>
              <label>City</label>
              <input type="text" name="city" [(ngModel)]="shipping.city" required>
            </div>
            <div>
              <label>Pin Code</label>
              <input type="text" name="pin" [(ngModel)]="shipping.pin" required>
            </div>
          </div>

          <label>Phone Number</label>
          <input type="text" name="phone" [(ngModel)]="shipping.phone" required>

          <div class="payment-methods">
            <h3>Payment Method</h3>
            <div class="radio-group">
              <label>
                <input type="radio" name="payment" value="paypal" [(ngModel)]="paymentMethod">
                PayPal
              </label>
              <label>
                <input type="radio" name="payment" value="cod" [(ngModel)]="paymentMethod">
                Cash on Delivery (COD)
              </label>
            </div>
          </div>

          <button type="submit" class="btn-primary">Place Order</button>
        </form>
      </div>

      <div class="checkout-summary">
        <h2>Order Summary</h2>
        <div class="total">
          <span>Total Amount:</span>
          <span>₹{{ total }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .checkout-container { display: grid; grid-template-columns: 2fr 1fr; gap: 4rem; padding: 4rem 10%; }
    .checkout-form { background: #111; padding: 2rem; border-radius: 15px; }
    .checkout-summary { background: #1a1a1a; padding: 2rem; border-radius: 15px; height: fit-content; }
    .row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .payment-methods { margin: 2rem 0; }
    .radio-group { display: flex; gap: 2rem; margin-top: 1rem; }
    .radio-group label { display: flex; align-items: center; gap: 0.5rem; color: #fff; cursor: pointer; }
    .total { display: flex; justify-content: space-between; font-size: 1.5rem; font-weight: 700; color: #00d2ff; margin-top: 1rem; }
  `]
})
export class CheckoutComponent {
  private cartService = inject(CartService);
  private authService = inject(AuthService);
  private orderService = inject(OrderService);
  private router = inject(Router);

  shipping = { name: '', address: '', city: '', pin: '', phone: '' };
  paymentMethod = 'cod';
  total = 0;

  constructor() {
    this.total = this.cartService.getTotal();
  }

  placeOrder() {
    let currentUser: any = null;
    this.authService.currentUser$.subscribe(user => currentUser = user);

    const orderData = {
      userId: currentUser ? currentUser.id : null,
      shippingAddress: this.shipping,
      paymentMethod: this.paymentMethod,
      items: [], // Expand with cart items if needed for real DB
      totalAmount: this.total
    };
    
    this.orderService.placeOrder(orderData).subscribe({
      next: (res) => {
        alert(res.message);
        this.cartService.clearCart();
        this.router.navigate(['/']);
      },
      error: (err) => alert('Error placing order: ' + err.error.message)
    });
  }
}
