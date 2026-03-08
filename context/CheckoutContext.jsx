'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const CheckoutContext = createContext();

export function CheckoutProvider({ children }) {
  const [address, setAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [orders, setOrders] = useState([]);

  // Try to load orders from localStorage on mount (simple persistence)
  useEffect(() => {
    try {
      const savedOrders = localStorage.getItem('shopez_orders');
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      }
    } catch (error) {
      console.error("Failed to load orders", error);
    }
  }, []);

  // Save orders to localStorage when they change
  useEffect(() => {
    try {
      localStorage.setItem('shopez_orders', JSON.stringify(orders));
    } catch (error) {
      console.error("Failed to save orders", error);
    }
  }, [orders]);

  const placeOrder = (cartItems, totalAmount) => {
    if (!address || !paymentMethod) return false;

    const newOrder = {
      id: `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      date: new Date().toISOString(),
      items: [...cartItems],
      totalAmount,
      address,
      paymentMethod,
      status: 'Processing'
    };

    setOrders(prev => [newOrder, ...prev]);
    
    // Clear current checkout state
    setAddress(null);
    setPaymentMethod(null);
    
    return newOrder;
  };

  const cancelOrder = (orderId) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: 'Cancelled' } : order
    ));
  };

  return (
    <CheckoutContext.Provider value={{
      address,
      setAddress,
      paymentMethod,
      setPaymentMethod,
      orders,
      placeOrder,
      cancelOrder
    }}>
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  return useContext(CheckoutContext);
}
