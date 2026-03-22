import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h2>Login to ELECTRO</h2>
        <form (submit)="onLogin()">
          <label>Email Address</label>
          <input type="email" name="email" [(ngModel)]="credentials.email" required placeholder="name@example.com">
          
          <label>Password</label>
          <input type="password" name="password" [(ngModel)]="credentials.password" required placeholder="••••••••">
          
          <button type="submit" class="btn-primary">Login</button>
        </form>
        <p class="switch-auth">
          Don't have an account? <a routerLink="/signup">Sign up here</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .auth-container { display: flex; justify-content: center; align-items: center; min-height: 80vh; }
    .auth-card { background: #1a1a1a; padding: 3rem; border-radius: 15px; width: 100%; max-width: 450px; box-shadow: 0 10px 40px rgba(0,0,0,0.5); }
    h2 { margin-bottom: 2rem; text-align: center; }
    .switch-auth { margin-top: 1.5rem; text-align: center; color: #aaa; }
    .switch-auth a { color: #00d2ff; text-decoration: none; }
    .btn-primary { width: 100%; margin-top: 1rem; }
  `]
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  credentials = { email: '', password: '' };

  onLogin() {
    this.authService.login(this.credentials).subscribe({
      next: (res) => {
        if (res.user.role === 'admin') {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/']);
        }
      },
      error: (err) => alert('Login failed: ' + err.error.message)
    });
  }
}
