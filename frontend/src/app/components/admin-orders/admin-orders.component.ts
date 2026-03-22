import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="orders-container">
      <h2>Order Tracking & Management</h2>
      
      <table class="orders-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Total Amount</th>
            <th>Payment Method</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let order of orders">
            <td>{{ order._id.substring(0, 8) }}...</td>
            <td>{{ order.userId?.email || 'Guest' }}</td>
            <td>₹{{ order.totalAmount }}</td>
            <td class="capitalize">{{ order.paymentMethod }}</td>
            <td>
              <span class="status-badge" [ngClass]="order.paymentStatus">
                {{ order.paymentStatus }}
              </span>
            </td>
            <td>
              <select (change)="updateStatus(order._id, $event)" [value]="order.paymentStatus">
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
              </select>
            </td>
          </tr>
        </tbody>
      </table>

      <div *ngIf="orders.length === 0" class="no-orders">
        <p>No orders found.</p>
      </div>
    </div>
  `,
  styles: [`
    .orders-container { background: #1a1a1a; padding: 2rem; border-radius: 15px; }
    h2 { margin-bottom: 2rem; color: #fff; }
    .orders-table { width: 100%; border-collapse: collapse; }
    th { text-align: left; padding: 1rem; border-bottom: 2px solid #222; color: #aaa; }
    td { padding: 1rem; border-bottom: 1px solid #222; }
    .capitalize { text-transform: capitalize; }
    .status-badge { padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.8rem; font-weight: 600; text-transform: uppercase; }
    .status-badge.pending { background: rgba(255, 193, 7, 0.1); color: #ffc107; }
    .status-badge.paid { background: rgba(40, 167, 69, 0.1); color: #28a745; }
    .status-badge.shipped { background: rgba(0, 123, 255, 0.1); color: #007bff; }
    .status-badge.delivered { background: rgba(23, 162, 184, 0.1); color: #17a2b8; }
    select { padding: 0.5rem; background: #222; color: #fff; border: 1px solid #333; border-radius: 5px; cursor: pointer; }
    .no-orders { text-align: center; padding: 3rem; color: #555; }
  `]
})
export class AdminOrdersComponent implements OnInit {
  private orderService = inject(OrderService);
  orders: any[] = [];

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.orderService.getAllOrders().subscribe(data => {
      this.orders = data;
    });
  }

  updateStatus(id: string, event: any) {
    const status = event.target.value;
    this.orderService.updateOrderStatus(id, status).subscribe(() => {
      alert('Order status updated!');
      this.loadOrders();
    });
  }
}
