import React from 'react';

export default function ProductCard({ product }) {
  // Support both key conventions safely
  const sellingPrice = product.sellingPrice ?? product.price ?? 0;
  const costPrice = product.costPrice ?? 0;
  const stockCount = product.stockCount ?? product.stock ?? 0;

  const isLowStock = stockCount <= 10;

  return (
    <div
      style={{
        border: '1px solid #e0e0e0',
        padding: '16px',
        margin: '10px',
        borderRadius: '8px',
        backgroundColor: '#ffffff',
        boxShadow: '0 2px 5px rgba(0,0,0,0.04)',
        position: 'relative'
      }}
    >
      {/* Stock Status Badge */}
      <span
        style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          backgroundColor: isLowStock ? '#ffebe9' : '#e6f4ea',
          color: isLowStock ? '#d93025' : '#137333',
          fontSize: '11px',
          padding: '3px 8px',
          borderRadius: '12px',
          fontWeight: 'bold'
        }}
      >
        {isLowStock ? 'Low Stock' : 'In Stock'}
      </span>

      <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', color: '#202124' }}>
        {product.name}
      </h3>

      <div style={{ fontSize: '13px', color: '#5f6368', lineHeight: '1.6' }}>
        <p style={{ margin: '4px 0' }}>
          <strong>Category:</strong> {product.category}
        </p>
        <p style={{ margin: '4px 0' }}>
          <strong>Current Stock:</strong>{' '}
          <span style={{ fontWeight: 'bold', color: isLowStock ? '#d93025' : '#202124' }}>
            {stockCount} Units
          </span>
        </p>

        <div style={{ marginTop: '10px', paddingTop: '8px', borderTop: '1px solid #f1f3f4' }}>
          <p style={{ margin: '2px 0', color: '#5f6368' }}>
            Cost Price: <strong>₹{costPrice}</strong>
          </p>
          <p style={{ margin: '2px 0', color: '#1a73e8', fontWeight: 'bold', fontSize: '15px' }}>
            Selling Price: ₹{sellingPrice}
          </p>
        </div>
      </div>
    </div>
  );
}