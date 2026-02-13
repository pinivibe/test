import { FormEvent, useEffect, useState } from 'react';

import { apiClient } from '../api/client';
import type { Customer } from '../types/models';

export function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const loadCustomers = async () => {
    try {
      setCustomers(await apiClient.listCustomers());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load customers');
    }
  };

  useEffect(() => {
    void loadCustomers();
  }, []);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');

    if (!name.trim() || !email.trim()) {
      setError('Name and email are required.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please provide a valid email address.');
      return;
    }

    try {
      await apiClient.createCustomer({ name: name.trim(), email: email.trim(), phone: phone.trim() || undefined });
      setName('');
      setEmail('');
      setPhone('');
      await loadCustomers();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create customer');
    }
  };

  return (
    <section>
      <h2>Customers</h2>
      <form className="card" onSubmit={handleSubmit}>
        <label>
          Name
          <input value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label>
          Email
          <input value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <label>
          Phone
          <input value={phone} onChange={(event) => setPhone(event.target.value)} />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit">Add Customer</button>
      </form>

      <ul className="list">
        {customers.map((customer) => (
          <li key={customer.id}>
            <strong>{customer.name}</strong> — {customer.email} {customer.phone ? `(${customer.phone})` : ''}
          </li>
        ))}
      </ul>
    </section>
  );
}
