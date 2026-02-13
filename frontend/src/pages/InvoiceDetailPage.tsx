import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import { apiClient } from '../api/client';
import type { InvoiceDetail } from '../types/models';

export function InvoiceDetailPage() {
  const { invoiceId } = useParams();
  const [invoice, setInvoice] = useState<InvoiceDetail | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadInvoice = async () => {
      if (!invoiceId) {
        setError('Invoice ID is missing');
        return;
      }
      try {
        setInvoice(await apiClient.getInvoice(Number(invoiceId)));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load invoice');
      }
    };

    void loadInvoice();
  }, [invoiceId]);

  if (error) {
    return <p className="error">{error}</p>;
  }

  if (!invoice) {
    return <p>Loading invoice...</p>;
  }

  return (
    <section className="card">
      <h2>Invoice #{invoice.id}</h2>
      <p>Status: {invoice.status}</p>
      <p>Amount: ${invoice.amount.toFixed(2)}</p>
      <p>Due date: {new Date(invoice.due_date).toLocaleDateString()}</p>
      <p>Description: {invoice.description || 'N/A'}</p>
      <h3>Customer</h3>
      <p>{invoice.customer.name}</p>
      <p>{invoice.customer.email}</p>
      <p>{invoice.customer.phone || 'No phone provided'}</p>
    </section>
  );
}
