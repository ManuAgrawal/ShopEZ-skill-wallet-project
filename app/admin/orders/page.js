'use client';

import Image from 'next/image';
import { useState } from 'react';
import './orders.css';

const initialOrders = [
  {
    id: '1',
    productName: 'Carrom board',
    description: 'Quality carrom board along with necessary equipment to make your free time more joyful',
    size: 'M',
    quantity: 2,
    price: 1838,
    paymentMethod: 'netbanking',
    userId: '64edcfad3631d148df3ce2e1',
    name: 'Simon',
    email: 'simon@gmail.com',
    mobile: '8798790898',
    orderedOn: '2023-08-30',
    address: 'Vizag',
    pincode: '502132',
    status: 'In-transit',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop'
  },
  {
    id: '2',
    productName: 'MRF cricket bat',
    description: 'Popular willow wood cricket bat from MRF. Suitable for your all format plays in all conditions.',
    size: 'M',
    quantity: 1,
    price: 1308,
    paymentMethod: 'netbanking',
    userId: '64edcfad3631d148df3ce2e2',
    name: 'Simon',
    email: 'simon@gmail.com',
    mobile: '8798790898',
    orderedOn: '2023-08-30',
    address: 'Vizag',
    pincode: '502132',
    status: 'Processing',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop'
  }
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(initialOrders);

  const handleStatusUpdate = (orderId, newStatus) => {
    setOrders(orders.map(order => order.id === orderId ? { ...order, status: newStatus } : order));
    // In a real app, API call goes here
  };

  return (
    <div className="admin-frame">
      <h1 className="admin-page-title">Orders</h1>
      
      <div className="orders-list">
        {orders.map((order) => (
          <div key={order.id} className="admin-order-card">
            <div className="order-image-box">
              <Image src={order.image} alt={order.productName} fill className="order-img" />
            </div>
            
            <div className="order-details-pane">
              <h3 className="order-item-title">{order.productName}</h3>
              <p className="order-item-desc">{order.description}</p>
              
              <div className="order-meta-row mb-2">
                <span><span className="label">Size:</span> {order.size}</span>
                <span><span className="label">Quantity:</span> {order.quantity}</span>
                <span><span className="label">Price:</span> ₹ {order.price}</span>
                <span><span className="label">Payment method:</span> {order.paymentMethod}</span>
              </div>
              
              <div className="order-meta-row mb-2">
                <span><span className="label">UserId:</span> {order.userId}</span>
                <span><span className="label">Name:</span> {order.name}</span>
                <span><span className="label">Email:</span> {order.email}</span>
                <span><span className="label">Mobile:</span> {order.mobile}</span>
              </div>
              
              <div className="order-meta-row mb-4">
                <span><span className="label">Ordered on:</span> {order.orderedOn}</span>
                <span><span className="label">Address:</span> {order.address}</span>
                <span><span className="label">Pincode:</span> {order.pincode}</span>
              </div>
              
              <div className="order-actions-row">
                <span className="status-text">
                  <span className="label">Order status:</span> {order.status}
                </span>
                
                <div className="status-update-form">
                  <select 
                    className="status-select" 
                    defaultValue="Update order status"
                    onChange={(e) => {
                      if(e.target.value !== 'Update order status') {
                         handleStatusUpdate(order.id, e.target.value);
                      }
                    }}
                  >
                    <option disabled>Update order status</option>
                    <option value="Processing">Processing</option>
                    <option value="In-transit">In-transit</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                  <button className="btn-primary-small">Update</button>
                  <button 
                    className="btn-danger-small"
                    onClick={() => handleStatusUpdate(order.id, 'Cancelled')}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
