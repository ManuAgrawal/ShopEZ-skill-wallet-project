'use client';

import { ShoppingCart, Heart, Share2, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { dummyProducts } from '@/lib/data';
import './product.css';

export default function ProductDetailsPage() {
  const params = useParams();
  const product = dummyProducts.find(p => p.id === params?.id) || dummyProducts[0];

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
