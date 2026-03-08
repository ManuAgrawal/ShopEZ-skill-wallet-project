'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import './AdminNavbar.css';

export default function AdminNavbar() {
  const router = useRouter();

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem('userRole'); // Clear mock auth state
    router.push('/');
  };
  return (
    <nav className="admin-navbar">
      <div className="admin-navbar-container">
        <div className="admin-brand">
          <Link href="/admin">ShopEZ (admin)</Link>
        </div>
        <div className="admin-links">
          <Link href="/">Home</Link>
          <Link href="/admin/users">Users</Link>
          <Link href="/admin/orders">Orders</Link>
          <Link href="/admin/products">Products</Link>
          <Link href="/admin/products/new">New Product</Link>
          <div className="admin-user-avatar" title="Logged in as Admin">A</div>
          <a href="#" className="logout-btn" onClick={handleLogout}>Logout</a>
        </div>
      </div>
    </nav>
  );
}
