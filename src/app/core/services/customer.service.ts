import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ApiResponse } from '../../models/api-response.model';
import { Customer, CustomerUpdateRequest } from '../../models/customer.model';

const MOCK_CUSTOMERS: Customer[] = [
  { customerId: 1, customerName: 'Admin User', email: 'admin@railconnect.com', phoneNumber: '9000000001', address: 'Mumbai', role: 'ADMIN', isActive: true, createdAt: '2025-01-01', updatedAt: '2025-01-01' },
  { customerId: 2, customerName: 'John Doe', email: 'user@railconnect.com', phoneNumber: '9000000002', address: 'Delhi', role: 'CUSTOMER', isActive: true, createdAt: '2025-01-01', updatedAt: '2025-01-01' },
  { customerId: 3, customerName: 'Priya Sharma', email: 'priya@example.com', phoneNumber: '9000000003', address: 'Bangalore', role: 'CUSTOMER', isActive: true, createdAt: '2025-01-15', updatedAt: '2025-01-15' },
  { customerId: 4, customerName: 'Rahul Verma', email: 'rahul@example.com', phoneNumber: '9000000004', address: 'Ahmedabad', role: 'CUSTOMER', isActive: true, createdAt: '2025-02-01', updatedAt: '2025-02-01' }
];

@Injectable({ providedIn: 'root' })
export class CustomerService {

  getCustomerById(id: number): Observable<ApiResponse<Customer>> {
    return of({ success: true, message: 'OK', data: MOCK_CUSTOMERS.find(c => c.customerId === id)! });
  }

  getAllCustomers(): Observable<ApiResponse<Customer[]>> {
    return of({ success: true, message: 'OK', data: MOCK_CUSTOMERS });
  }

  updateCustomer(id: number, request: CustomerUpdateRequest): Observable<ApiResponse<Customer>> {
    const idx = MOCK_CUSTOMERS.findIndex(c => c.customerId === id);
    if (idx > -1) Object.assign(MOCK_CUSTOMERS[idx], request);
    return of({ success: true, message: 'Profile updated!', data: MOCK_CUSTOMERS[idx] });
  }

  deactivateCustomer(id: number): Observable<ApiResponse<void>> {
    const idx = MOCK_CUSTOMERS.findIndex(c => c.customerId === id);
    if (idx > -1) MOCK_CUSTOMERS.splice(idx, 1);
    return of({ success: true, message: 'Customer removed.', data: undefined });
  }
}
