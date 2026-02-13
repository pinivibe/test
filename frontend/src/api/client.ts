import type {
  CreateCustomerRequest,
  CreateInvoiceRequest,
  Customer,
  Invoice,
  InvoiceDetail,
  LoginRequest,
  LoginResponse,
} from '../types/models';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

class ApiClient {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
  }

  private async request<T>(path: string, options: RequestInit = {}): Promise<T> {
    const headers = new Headers(options.headers);
    headers.set('Content-Type', 'application/json');

    if (this.token) {
      headers.set('Authorization', `Bearer ${this.token}`);
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const body = await response.json().catch(() => ({ detail: 'Unknown API error' }));
      throw new Error(body.detail ?? 'Request failed');
    }

    return response.json() as Promise<T>;
  }

  login(payload: LoginRequest): Promise<LoginResponse> {
    return this.request<LoginResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  listCustomers(): Promise<Customer[]> {
    return this.request<Customer[]>('/customers');
  }

  createCustomer(payload: CreateCustomerRequest): Promise<Customer> {
    return this.request<Customer>('/customers', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  listInvoices(): Promise<Invoice[]> {
    return this.request<Invoice[]>('/invoices');
  }

  createInvoice(payload: CreateInvoiceRequest): Promise<Invoice> {
    return this.request<Invoice>('/invoices', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  getInvoice(invoiceId: number): Promise<InvoiceDetail> {
    return this.request<InvoiceDetail>(`/invoices/${invoiceId}`);
  }
}

export const apiClient = new ApiClient();
