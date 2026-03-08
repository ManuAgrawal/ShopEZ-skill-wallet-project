'use client';

import Link from 'next/link';
import { Search, ShoppingCart, User } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import LoginModal from './LoginModal';
import './Navbar.css';

export default function Navbar() {
  const { cartCount } = useCart();
  const [isLoginOpen, setLoginOpen] = useState(false);
  
  // Dummy auth state for demonstration
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const userName = "Customer";

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowDropdown(false);
    localStorage.removeItem('userRole');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container container">
        {/* Logo */}
        <Link href="/" className="navbar-logo">
          ShopEZ
        </Link>
        
        {/* Search Bar */}
        <div className="navbar-search">
          <input 
            type="text" 
            placeholder="Search Electronics, Fashion, mobiles, etc." 
            className="search-input"
          />
          <button className="search-button" aria-label="Search">
            <Search size={20} />
          </button>
        </div>

        {/* Right Actions */}
        <div className="navbar-actions">
           {isLoggedIn ? (
             <div className="user-profile-wrapper">
               <div 
                 className="user-avatar" 
                 title="Logged in as Customer"
                 onClick={() => setShowDropdown(!showDropdown)}
               >
                 {userName.charAt(0).toUpperCase()}
               </div>
               
               {showDropdown && (
                 <div className="user-dropdown">
                   <button onClick={handleLogout} className="logout-action-btn">
                     Logout
                   </button>
                 </div>
               )}
             </div>
           ) : (
             <button className="auth-button" onClick={() => setLoginOpen(true)}>
                <User size={18} />
                <span>Login</span>
             </button>
           )}
           
           <Link href="/cart" className="cart-button">
             <ShoppingCart size={24} />
             {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
           </Link>
        </div>
      </div>
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setLoginOpen(false)} 
        onLoginSuccess={() => setIsLoggedIn(true)}
      />
    </nav>
  );
}
