'use client';

import { X } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import './LoginModal.css';

export default function LoginModal({ isOpen, onClose, onLoginSuccess }) {
  const router = useRouter();
  const [role, setRole] = useState('Customer');

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content animate-fade-in" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>

        <div className="modal-header">
          <h2 className="modal-title">Welcome Back</h2>
          <p className="modal-subtitle">
            Login to access your orders, wishlist, and more.
          </p>
        </div>

        <form className="modal-form" onSubmit={(e) => { 
          e.preventDefault(); 
          if(onLoginSuccess) onLoginSuccess();
          onClose(); 
          if(role === 'Admin') router.push('/admin/products');
        }}>
          
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" placeholder="john@example.com" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" placeholder="••••••••" required />
          </div>

          <div className="form-group">
            <label htmlFor="role">Login as</label>
            <select id="role" value={role} onChange={(e) => setRole(e.target.value)} className="modal-select">
              <option value="Customer">Customer</option>
              <option value="Admin">Admin</option>
            </select>
          </div>

          <button type="submit" className="submit-btn">
            Login
          </button>
        </form>

        <div className="modal-footer">
          <p>
            Don't have an account?
            <button className="toggle-mode-btn" onClick={() => {
              onClose();
              router.push('/register');
             }}>
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
