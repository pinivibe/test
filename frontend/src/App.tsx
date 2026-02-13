import { FormEvent, useState } from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';

import { apiClient } from './api/client';
import { CustomersPage } from './pages/CustomersPage';
import { InvoiceDetailPage } from './pages/InvoiceDetailPage';
import { InvoicesPage } from './pages/InvoicesPage';

export function App() {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');

  const loggedIn = Boolean(token);
  apiClient.setToken(token);

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Username and password are required.');
      return;
    }

    try {
      const response = await apiClient.login({ username, password });
      localStorage.setItem('token', response.access_token);
      setToken(response.access_token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  if (!loggedIn) {
    return (
      <main className="container">
        <h1>Admin Login</h1>
        <form className="card" onSubmit={handleLogin}>
          <label>
            Username
            <input value={username} onChange={(event) => setUsername(event.target.value)} />
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
          </label>
          {error && <p className="error">{error}</p>}
          <button type="submit">Login</button>
        </form>
      </main>
    );
  }

  return (
    <main className="container">
      <header className="toolbar">
        <h1>Customer + Invoice Manager</h1>
        <nav>
          <Link to="/customers">Customers</Link>
          <Link to="/invoices">Invoices</Link>
          <button onClick={handleLogout}>Logout</button>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Navigate to="/customers" replace />} />
        <Route path="/customers" element={<CustomersPage />} />
        <Route path="/invoices" element={<InvoicesPage />} />
        <Route path="/invoices/:invoiceId" element={<InvoiceDetailPage />} />
      </Routes>
    </main>
  );
}
