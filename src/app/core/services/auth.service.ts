import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { ApiResponse } from '../../models/api-response.model';
import { Customer, LoginRequest, CustomerRegistrationRequest, LoggedInUser } from '../../models/customer.model';

// ── MOCK CREDENTIALS ─────────────────────────────────────────────────────────
// Admin:    admin@railconnect.com  /  admin123
// Customer: user@railconnect.com   /  user123
// ─────────────────────────────────────────────────────────────────────────────

interface MockUser extends Customer {
  password: string;
}

const MOCK_USERS: MockUser[] = [
  {
    customerId: 1, customerName: 'Admin User', email: 'admin@railconnect.com',
    phoneNumber: '9000000001', address: 'Mumbai', role: 'ADMIN',
    isActive: true, createdAt: '2025-01-01', updatedAt: '2025-01-01', password: 'admin123'
  },
  {
    customerId: 2, customerName: 'John Doe', email: 'user@railconnect.com',
    phoneNumber: '9000000002', address: 'Delhi', role: 'CUSTOMER',
    isActive: true, createdAt: '2025-01-01', updatedAt: '2025-01-01', password: 'user123'
  }
];

@Injectable({ providedIn: 'root' })
export class AuthService {

  private SESSION_KEY = 'trainapp_user';

  constructor(private router: Router) {}

  login(request: LoginRequest): Observable<ApiResponse<Customer>> {
    const match = MOCK_USERS.find(
      u => u.email === request.email && u.password === request.password
    );

    if (match) {
      const user: LoggedInUser = {
        customerId: match.customerId,
        customerName: match.customerName,
        email: match.email,
        role: match.role
      };
      localStorage.setItem(this.SESSION_KEY, JSON.stringify(user));
      const { password, ...customerData } = match;
      return of({ success: true, message: 'Login successful', data: customerData as Customer });
    }

    return throwError(() => ({
      error: { success: false, message: 'Invalid email or password. Try admin@railconnect.com / admin123' }
    }));
  }

  register(request: CustomerRegistrationRequest): Observable<ApiResponse<Customer>> {
    const newUser: MockUser = {
      customerId: Date.now(),
      customerName: request.customerName,
      email: request.email,
      phoneNumber: request.phoneNumber,
      address: request.address,
      role: 'CUSTOMER',
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      password: request.password
    };
    MOCK_USERS.push(newUser);
    const { password, ...customerData } = newUser;
    return of({ success: true, message: 'Registration successful', data: customerData as Customer });
  }

  logout(): void {
    localStorage.removeItem(this.SESSION_KEY);
    this.router.navigate(['/login']);
  }

  getLoggedInUser(): LoggedInUser | null {
    const stored = localStorage.getItem(this.SESSION_KEY);
    return stored ? JSON.parse(stored) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getLoggedInUser();
  }

  isAdmin(): boolean {
    return this.getLoggedInUser()?.role === 'ADMIN';
  }

  isCustomer(): boolean {
    return this.getLoggedInUser()?.role === 'CUSTOMER';
  }

  getCurrentUserId(): number | null {
    return this.getLoggedInUser()?.customerId ?? null;
  }
}
