export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: 'bearer';
}

export interface Customer {
  id: number;
  name: string;
  email: string;
  phone?: string;
  created_at: string;
}

export interface CreateCustomerRequest {
  name: string;
  email: string;
  phone?: string;
}

export interface Invoice {
  id: number;
  customer_id: number;
  amount: number;
  status: string;
  description?: string;
  due_date: string;
  created_at: string;
}

export interface CreateInvoiceRequest {
  customer_id: number;
  amount: number;
  status: string;
  description?: string;
  due_date: string;
}

export interface InvoiceDetail extends Invoice {
  customer: Customer;
}
