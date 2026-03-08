'use client';

import './newProduct.css';

export default function NewProductPage() {
  return (
    <div className="new-product-frame">
      <div className="new-product-card admin-card">
        <h1 className="admin-title text-center">New Product</h1>
        
        <form className="new-product-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-row-2">
            <input type="text" className="admin-input" placeholder="Product name" required />
            <input type="text" className="admin-input" placeholder="Product Description" required />
          </div>
          
          <div className="form-row-1">
             <input type="url" className="admin-input" placeholder="Thumbnail img url" required />
          </div>
          
          <div className="form-row-3">
             <input type="url" className="admin-input" placeholder="Add on img1 url" />
             <input type="url" className="admin-input" placeholder="Add on img2 url" />
             <input type="url" className="admin-input" placeholder="Add on img3 url" />
          </div>

          <div className="checkboxes-section">
            <h3 className="section-subtitle">Available Size</h3>
            <div className="checkbox-row">
              <label className="checkbox-label"><input type="checkbox" value="S" /> S</label>
              <label className="checkbox-label"><input type="checkbox" value="M" /> M</label>
              <label className="checkbox-label"><input type="checkbox" value="L" /> L</label>
              <label className="checkbox-label"><input type="checkbox" value="XL" /> XL</label>
            </div>
          </div>

          <div className="checkboxes-section">
            <h3 className="section-subtitle">Gender</h3>
            <div className="checkbox-row">
              <label className="checkbox-label"><input type="radio" name="gender" value="Men" /> Men</label>
              <label className="checkbox-label"><input type="radio" name="gender" value="Women" /> Women</label>
              <label className="checkbox-label"><input type="radio" name="gender" value="Unisex" /> Unisex</label>
            </div>
          </div>

          <button type="submit" className="btn-primary-large">Add product</button>
        </form>
      </div>
    </div>
  );
}
