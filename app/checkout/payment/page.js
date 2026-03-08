'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCheckout } from '@/context/CheckoutContext';
import { useCart } from '@/context/CartContext';
import '../address/address.css'; // Reuse base container styles
import './payment.css';

const paymentMethods = [
  { id: 'upi', title: 'UPI / QR', desc: 'Google Pay, PhonePe, Paytm & more' },
  { id: 'card', title: 'Credit / Debit Card', desc: 'Visa, MasterCard, RuPay' },
  { id: 'cod', title: 'Cash on Delivery', desc: 'Pay at your doorstep' }
];

export default function PaymentPage() {
  const router = useRouter();
  const { cartItems, clearCart } = useCart();
  const { address, paymentMethod, setPaymentMethod, placeOrder } = useCheckout();
  const [selectedMethod, setSelectedMethod] = useState(paymentMethod || 'upi');

  const totalMRP = cartItems.reduce((acc, item) => acc + (item.originalPrice * item.quantity), 0);
  const totalDiscount = cartItems.reduce((acc, item) => acc + ((item.originalPrice - item.price) * item.quantity), 0);
  const finalPrice = totalMRP - totalDiscount;

  // Protect route
  useEffect(() => {
    if (!cartItems || cartItems.length === 0) {
      router.push('/cart');
    } else if (!address) {
      router.push('/checkout/address');
    }
  }, [cartItems, address, router]);

  if (!cartItems || cartItems.length === 0 || !address) return null;

  const handlePayment = () => {
    setPaymentMethod(selectedMethod);
    
    // We update context separately here for synchronous flow, 
    // although setState is async, placeOrder takes the current variables or relies on context state.
    // To be safe, we'll pass the method directly if needed, or rely on a slight delay.
    // Given the structure, we can wrap this up:
    
    setTimeout(() => {
      const order = placeOrder(cartItems, finalPrice);
      if (order) {
        clearCart();
        router.push('/checkout/success');
      }
    }, 100);
  };

  return (
    <div className="checkout-container container">
      <div className="checkout-card shadow-container">
        <div className="checkout-header">
          <h1 className="checkout-title">Payment Details</h1>
          <p className="checkout-subtitle">Choose how you want to pay</p>
        </div>

        <div className="payment-options">
          {paymentMethods.map(method => (
            <label 
              key={method.id} 
              className="payment-option"
              data-selected={selectedMethod === method.id}
            >
              <input 
                type="radio" 
                name="payment_method" 
                value={method.id}
                checked={selectedMethod === method.id}
                onChange={() => setSelectedMethod(method.id)}
              />
              <div className="payment-option-content">
                <span className="payment-option-title">{method.title}</span>
                <span className="payment-option-desc">{method.desc}</span>
              </div>
            </label>
          ))}
        </div>

        <div className="order-summary-box">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Items ({cartItems.length})</span>
            <span>₹ {totalMRP}</span>
          </div>
          <div className="summary-row">
            <span>Discount</span>
            <span style={{ color: '#16a34a' }}>- ₹ {totalDiscount}</span>
          </div>
          <div className="summary-row">
            <span>Delivery</span>
            <span style={{ color: '#16a34a' }}>Free</span>
          </div>
          <div className="summary-row total">
            <span>Amount to Pay</span>
            <span>₹ {finalPrice}</span>
          </div>
        </div>

        <button 
          className="btn-continue btn-pay" 
          onClick={handlePayment}
        >
          {selectedMethod === 'cod' ? 'Place Order' : `Pay ₹ ${finalPrice}`}
        </button>
      </div>
    </div>
  );
}
