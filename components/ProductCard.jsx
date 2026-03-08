import Link from 'next/link';
import './ProductCard.css';

export default function ProductCard({ product }) {
  // Calculate discount percentage
  const discountPercent = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div className="product-card">
      <Link href={`/product/${product.id}`} className="product-image-link">
        <div className="product-image-container">
          <img 
            src={product.image} 
            alt={product.title} 
            className="product-card-image"
          />
          {discountPercent > 0 && (
            <span className="product-badge">{discountPercent}% OFF</span>
          )}
        </div>
      </Link>
      
      <div className="product-info">
        <Link href={`/product/${product.id}`} className="product-title-link">
          <h3 className="product-title">{product.title}</h3>
        </Link>
        
        <p className="product-category">{product.category}</p>
        
        <div className="product-price-row">
          <span className="product-price">₹{product.price}</span>
          {product.originalPrice > product.price && (
            <span className="product-original-price">₹{product.originalPrice}</span>
          )}
        </div>
      </div>
    </div>
  );
}
