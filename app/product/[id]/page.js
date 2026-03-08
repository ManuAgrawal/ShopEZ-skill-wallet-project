'use client';

import { ShoppingCart, Heart, Share2, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import './product.css';

// Re-using dummy product, in real app fetch by ID
const product = {
  id: 'p1',
  title: 'Sony WH-1000XM5 Wireless Noise Canceling Headphones',
  category: 'Electronics',
  price: 29990,
  originalPrice: 34990,
  description: 'Industry-leading noise cancellation. Two processors control 8 microphones for unprecedented noise cancellation. With Auto NC Optimizer, noise canceling is automatically optimized based on your wearing conditions and environment.',
  features: [
    'Magnificent Sound, engineered to perfection with the new Integrated Processor V1',
    'Crystal clear hands-free calling with 4 beamforming microphones',
    'Up to 30-hour battery life with quick charging',
    'Ultra-comfortable, lightweight design with soft fit leather'
  ],
  image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&h=800&fit=crop',
  images: [
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=800&h=800&fit=crop'
  ],
  rating: 4.8,
  reviews: 1245
};

export default function ProductDetailsPage({ params }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleQtyChange = (delta) => {
    setQuantity(prev => Math.max(1, prev + delta));
  };

  return (
    <div className="product-page-container container">
      <div className="product-layout shadow-container">
        
        {/* Left: Images */}
        <div className="product-gallery">
          <div className="main-image-wrapper">
             <img src={product.image} alt={product.title} className="main-image" />
          </div>
          <div className="thumbnail-list">
             {product.images.map((img, idx) => (
                <div key={idx} className={`thumbnail-wrapper ${idx === 0 ? 'active' : ''}`}>
                   <img src={img} alt={`${product.title} view ${idx + 1}`} className="thumbnail-image" />
                </div>
             ))}
          </div>
        </div>

        {/* Right: Details */}
        <div className="product-details">
           <div className="product-header">
              <span className="product-category">{product.category}</span>
              <div className="product-actions">
                 <button className="icon-btn"><Share2 size={20} /></button>
                 <button className="icon-btn"><Heart size={20} /></button>
              </div>
           </div>
           
           <h1 className="product-main-title">{product.title}</h1>
           
           <div className="product-rating">
              <span className="stars">★★★★★</span>
              <span className="rating-text">{product.rating} ({product.reviews} reviews)</span>
           </div>

           <div className="product-pricing">
              <span className="current-price">₹{product.price}</span>
              {product.originalPrice > product.price && (
                 <>
                    <span className="original-price">₹{product.originalPrice}</span>
                    <span className="discount-badge">{discountPercent}% OFF</span>
                 </>
              )}
           </div>
           <p className="taxes-inclusive">Inclusive of all taxes</p>

           <div className="product-description">
              <p>{product.description}</p>
              <ul className="feature-list">
                 {product.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                 ))}
              </ul>
           </div>

           {/* Add to Cart Actions */}
           <div className="purchase-actions">
              <div className="quantity-selector">
                 <button className="qty-btn" onClick={() => handleQtyChange(-1)}>-</button>
                 <span className="qty-value">{quantity}</span>
                 <button className="qty-btn" onClick={() => handleQtyChange(1)}>+</button>
              </div>
              <button 
                className="add-to-cart-btn" 
                onClick={handleAddToCart}
                style={{ backgroundColor: isAdded ? '#10b981' : undefined }}
              >
                 <ShoppingCart size={20} />
                 {isAdded ? 'Added!' : 'Add to Cart'}
              </button>
              <button className="buy-now-btn">Buy Now</button>
           </div>

           {/* Trust Badges */}
           <div className="trust-badges">
              <div className="badge-item">
                 <ShieldCheck className="badge-icon" size={24} />
                 <span>1 Year<br/>Warranty</span>
              </div>
              <div className="badge-item">
                 <RotateCcw className="badge-icon" size={24} />
                 <span>7 Days<br/>Replacement</span>
              </div>
              <div className="badge-item">
                 <Truck className="badge-icon" size={24} />
                 <span>Free<br/>Delivery</span>
              </div>
           </div>
           
        </div>
      </div>
    </div>
  );
}
