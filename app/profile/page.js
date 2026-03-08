'use client';

import Link from 'next/link';
import { useCheckout } from '@/context/CheckoutContext';
import './profile.css';

export default function ProfilePage() {
  const { orders, cancelOrder } = useCheckout();

  return (
    <div className="profile-container container">
      
      <div className="profile-header">
        <h1 className="profile-title">My Profile</h1>
        <p className="profile-subtitle">View and manage your recent orders.</p>
      </div>

      <div className="orders-section">
        <h2 className="section-title" style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Order History</h2>
        
        {orders.length === 0 ? (
          <div className="no-orders-state shadow-container">
            <h3 className="no-orders-title">No orders yet</h3>
            <p className="no-orders-desc">Looks like you haven't placed an order yet.</p>
            <Link href="/" className="btn-shop">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order.id} className="order-card shadow-container" style={{ padding: 0 }}>
                
                <div className="order-header">
                  <div className="order-meta-group">
                    <div className="order-meta">
                      <span className="meta-label">Order Placed</span>
                      <span className="meta-value">
                        {new Date(order.date).toLocaleDateString('en-IN', {
                          year: 'numeric', month: 'long', day: 'numeric'
                        })}
                      </span>
                    </div>
                    <div className="order-meta">
                      <span className="meta-label">Total Amount</span>
                      <span className="meta-value">₹ {order.totalAmount}</span>
                    </div>
                    <div className="order-meta">
                      <span className="meta-label">Order ID</span>
                      <span className="meta-value">#{order.id}</span>
                    </div>
                  </div>
                  
                  <div className="order-status-wrapper" style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
                    <span 
                      className={`order-status ${order.status === 'Cancelled' ? '' : 'status-processing'}`} 
                      style={order.status === 'Cancelled' ? {backgroundColor: '#fee2e2', color: '#b91c1c'} : {}}
                    >
                      {order.status}
                    </span>
                    {order.status === 'Processing' && (
                      <button 
                        onClick={() => cancelOrder(order.id)} 
                        style={{padding: '0.4rem 0.8rem', border: '1px solid #ef4444', backgroundColor: 'transparent', color: '#ef4444', borderRadius: '0.5rem', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500}}
                        onMouseOver={(e) => { e.target.style.backgroundColor = '#fef2f2'; }}
                        onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; }}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>

                <div className="order-items">
                  {order.items.map((item, index) => (
                    <div key={`${item.id}-${index}`} className="order-item">
                      <img src={item.image} alt={item.title} className="order-item-image" />
                      <div className="order-item-details">
                        <h4 className="order-item-title">{item.title}</h4>
                        <div className="order-item-meta">
                          {item.size && <span>Size: {item.size} • </span>}
                          <span>Qty: {item.quantity}</span>
                        </div>
                        <div style={{ marginTop: '0.25rem', fontWeight: 600 }}>
                          ₹ {item.price * item.quantity}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
