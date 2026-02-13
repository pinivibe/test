import { FormEvent, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { apiClient } from '../api/client';
import type { Customer, Invoice } from '../types/models';

export function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [customerId, setCustomerId] = useState('');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState('draft');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      const [invoiceData, customerData] = await Promise.all([apiClient.listInvoices(), apiClient.listCustomers()]);
      setInvoices(invoiceData);
      setCustomers(customerData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load invoices');
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');

    if (!customerId || !amount || !dueDate) {
      setError('Customer, amount, and due date are required.');
      return;
    }

    const parsedAmount = Number(amount);
    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      setError('Amount must be greater than zero.');
      return;
    }

    try {
      await apiClient.createInvoice({
        customer_id: Number(customerId),
        amount: parsedAmount,
        status,
        description: description.trim() || undefined,
        due_date: new Date(dueDate).toISOString(),
      });

      setCustomerId('');
      setAmount('');
      setStatus('draft');
      setDescription('');
      setDueDate('');
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create invoice');
    }
  };

  return (
    <section>
      <h2>Invoices</h2>
      <form className="card" onSubmit={handleSubmit}>
        <label>
          Customer
          <select value={customerId} onChange={(event) => setCustomerId(event.target.value)}>
            <option value="">Select customer</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Amount
          <input type="number" min="0" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} />
        </label>

        <label>
          Status
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="draft">Draft</option>
            <option value="sent">Sent</option>
            <option value="paid">Paid</option>
          </select>
        </label>

        <label>
          Due date
          <input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
        </label>

        <label>
          Description
          <textarea value={description} onChange={(event) => setDescription(event.target.value)} />
        </label>

        {error && <p className="error">{error}</p>}
        <button type="submit">Create Invoice</button>
      </form>

      <ul className="list">
        {invoices.map((invoice) => (
          <li key={invoice.id}>
            <Link to={`/invoices/${invoice.id}`}>Invoice #{invoice.id}</Link> — ${invoice.amount.toFixed(2)} ({invoice.status})
          </li>
        ))}
      </ul>
    </section>
  );
}
