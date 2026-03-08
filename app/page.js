import CategoryRow from '@/components/CategoryRow';
import ProductCard from '@/components/ProductCard';
import './page.css';

const dummyProducts = [
  {
    id: 'p1',
    title: 'Sony WH-1000XM5 Wireless Noise Canceling Headphones',
    category: 'Electronics',
    price: 29990,
    originalPrice: 34990,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&h=600&fit=crop'
  },
  {
    id: 'p2',
    title: 'Minimalist Cotton T-Shirt - Premium Quality',
    category: 'Fashion',
    price: 899,
    originalPrice: 1299,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop'
  },
  {
    id: 'p3',
    title: 'Apple iPhone 15 Pro (128GB) - Natural Titanium',
    category: 'Mobiles',
    price: 134900,
    originalPrice: 134900,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&h=600&fit=crop'
  },
  {
    id: 'p4',
    title: 'Organic Fresh Avocados - Pack of 4',
    category: 'Groceries',
    price: 350,
    originalPrice: 450,
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=600&h=600&fit=crop'
  },
  {
    id: 'p5',
    title: 'Pro Yoga Mat with Alignment Lines (6mm)',
    category: 'Sports',
    price: 1499,
    originalPrice: 2499,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=600&fit=crop'
  },
  {
    id: 'p6',
    title: 'Nintendo Switch OLED Model - White Joy-Con',
    category: 'Electronics',
    price: 32990,
    originalPrice: 34990,
    image: 'https://images.unsplash.com/photo-1605901309584-818e25960b8f?w=600&h=600&fit=crop'
  },
  {
    id: 'p7',
    title: 'Men\'s Classic Leather Watch',
    category: 'Fashion',
    price: 2499,
    originalPrice: 4999,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=600&fit=crop'
  },
  {
    id: 'p8',
    title: 'Samsung Galaxy S24 Ultra 5G AI Smartphone',
    category: 'Mobiles',
    price: 129999,
    originalPrice: 134999,
    image: 'https://images.unsplash.com/photo-1707227155639-661cc274e1e8?w=600&h=600&fit=crop'
  }
];

export default function Home() {
  return (
    <main className="home-container">
      <div className="container shadow-container">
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
