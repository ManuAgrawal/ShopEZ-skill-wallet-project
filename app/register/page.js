'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import './register.css';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    userType: 'Customer' // Default to Customer
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock Authentication and Redirect based on role
    // In a real app, you would send this to your backend to hash the password and create the user record
    console.log("Mock Registration:", formData);

    if (formData.userType === 'Admin') {
      router.push('/admin/products');
    } else {
      router.push('/');
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h1 className="register-title">Register</h1>
        
        <form className="register-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input 
              type="text" 
              name="username"
              placeholder="Username" 
              value={formData.username}
              onChange={handleChange}
              required 
            />
          </div>
          
          <div className="form-group">
            <input 
              type="email" 
              name="email"
              placeholder="Email address" 
              value={formData.email}
              onChange={handleChange}
              required 
            />
          </div>
          
          <div className="form-group">
            <input 
              type="password" 
              name="password"
              placeholder="Password" 
              value={formData.password}
              onChange={handleChange}
              required 
            />
          </div>

          <div className="form-group select-wrapper">
            <select 
              name="userType"
              value={formData.userType} 
              onChange={handleChange}
              required
            >
              <option disabled>User type</option>
              <option value="Admin">Admin</option>
              <option value="Customer">Customer</option>
            </select>
          </div>

          <button type="submit" className="submit-btn" >
            Register
          </button>
        </form>

        <div className="register-footer">
          <p>
            Already registered? <button onClick={() => {
                // To trigger login modal from the register page, 
                // we would normally use global state or prompt returning to home.
                // For this demo, clicking login returns to home where they can click login 
                // OR we can pass a query param. Sending to home is simplest reliable path.
                router.push('/?login=true');
              }}>
              Login
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
