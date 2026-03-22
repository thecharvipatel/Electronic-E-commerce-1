import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h2>Create Account</h2>
        <form (submit)="onSignup()">
          <label>Email Address</label>
          <input type="email" name="email" [(ngModel)]="user.email" required placeholder="name@example.com">
          
          <label>Password</label>
          <input type="password" name="password" [(ngModel)]="user.password" required placeholder="••••••••">
          
          <div class="role-selection">
             <label>Register as:</label>
             <div class="radio-group">
                <label><input type="radio" name="role" value="user" [(ngModel)]="user.role"> User</label>
                <label><input type="radio" name="role" value="admin" [(ngModel)]="user.role"> Admin</label>
             </div>
          </div>

          <button type="submit" class="btn-primary">Sign Up</button>
        </form>
        <p class="switch-auth">
          Already have an account? <a routerLink="/login">Login here</a>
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
    .role-selection { margin-bottom: 1.5rem; }
    .radio-group { display: flex; gap: 1.5rem; margin-top: 0.5rem; }
    .radio-group label { display: flex; align-items: center; gap: 0.5rem; color: #fff; cursor: pointer; }
    .btn-primary { width: 100%; margin-top: 1rem; }
  `]
})
export class SignupComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  user = { email: '', password: '', role: 'user' };

  onSignup() {
    this.authService.signup(this.user).subscribe({
      next: () => {
        alert('Registration successful! Please login.');
        this.router.navigate(['/login']);
      },
      error: (err) => alert('Signup failed: ' + err.error.message)
    });
  }
}
