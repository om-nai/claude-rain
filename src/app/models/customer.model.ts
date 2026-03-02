export interface Customer {
  customerId: number;
  customerName: string;
  email: string;
  phoneNumber: string;
  address: string;
  role: 'ADMIN' | 'CUSTOMER';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerRegistrationRequest {
  customerName: string;
  email: string;
  phoneNumber: string;
  address: string;
  password: string;
}

export interface CustomerUpdateRequest {
  customerName?: string;
  email?: string;
  phoneNumber?: string;
  address?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoggedInUser {
  customerId: number;
  customerName: string;
  email: string;
  role: 'ADMIN' | 'CUSTOMER';
}
