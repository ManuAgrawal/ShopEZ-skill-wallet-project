'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';
import './success.css';

export default function OrderSuccessPage() {
  return (
    <div className="success-container container">
      <div className="success-icon-wrapper">
        <Check size={40} strokeWidth={3} />
      </div>
      
      <h1 className="success-title">Order placed successfully!</h1>
      
      <p className="success-message">
        Thank you for your purchase. We've received your order and will start processing it right away. 
        You will receive an email confirmation shortly.
      </p>
      
      <div className="success-actions">
        <Link href="/profile" className="btn-primary">
          View My Orders
        </Link>
        <Link href="/" className="btn-secondary">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
