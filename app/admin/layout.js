import AdminNavbar from '@/components/admin/AdminNavbar';
import './admin.css';

export const metadata = {
  title: 'ShopEZ Admin',
  description: 'Admin dashboard for ShopEZ',
};

// This layout isolates the admin styling from the main site
export default function AdminLayout({ children }) {
  return (
    <div className="admin-root">
      <AdminNavbar />
      <main className="admin-main">
        {children}
      </main>
    </div>
  );
}
