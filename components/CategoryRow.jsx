import Link from 'next/link';
import './CategoryRow.css';

const categories = [
  {
    id: 'fashion',
    name: 'Fashion',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    color: '#e5d5ce'
  },
  {
    id: 'electronics',
    name: 'Electronics',
    image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=400&h=400&fit=crop',
    color: '#ebdcdb'
  },
  {
    id: 'mobiles',
    name: 'Mobiles',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop',
    color: '#f0e3e2'
  },
  {
    id: 'groceries',
    name: 'Groceries',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop',
    color: '#e2cfcb'
  },
  {
    id: 'sports',
    name: 'Sports Equipments',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=400&fit=crop',
    color: '#dcd1c8'
  }
];

export default function CategoryRow() {
  return (
    <div className="category-row-container">
      <div className="category-grid">
        {categories.map((category) => (
          <Link href={`/category/${category.id}`} key={category.id} className="category-card">
            <div className="category-image-wrapper" style={{ backgroundColor: category.color }}>
              <img src={category.image} alt={category.name} className="category-image" />
            </div>
            <div className="category-name-banner">
              {category.name}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
