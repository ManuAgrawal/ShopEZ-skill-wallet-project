import React from 'react';

export default async function CategoryPage({ params }) {
  const resolvedParams = await params;
  const categoryId = resolvedParams?.id || 'unknown';
  
  return (
    <div className="container" style={{ padding: '60px 20px', minHeight: '60vh' }}>
      <h1>{categoryId.charAt(0).toUpperCase() + categoryId.slice(1)} Products</h1>
      <p style={{ marginTop: '20px', color: '#64748b' }}>
        This category page is under construction. Products for {categoryId} will be listed here.
      </p>
    </div>
  );
}
