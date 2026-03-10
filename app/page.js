import CategoryRow from '@/components/CategoryRow';
import ProductCard from '@/components/ProductCard';
import './page.css';

import { dummyProducts } from '@/lib/data';

export default function Home() {
  return (
    <main className="home-container">
      <div className="home-content-wrapper shadow-container">
        {/* Banner Placeholder */}
        <div className="banner-wrapper">
          <div className="banner-placeholder">
             {/* Realistic banner to match mock */}
             <div className="banner-content">
               <span className="banner-sub">UP TO 50% OFF</span>
               <h2 className="banner-title">SUPER<br/>SALE</h2>
               <button className="banner-btn">SHOP NOW</button>
             </div>
          </div>
        </div>

        {/* Categories */}
        <CategoryRow />
        
        {/* Featured Products */}
        <div className="home-products-section">
          <h2 className="section-title">Trending Now</h2>
          <div className="products-grid">
            {dummyProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
