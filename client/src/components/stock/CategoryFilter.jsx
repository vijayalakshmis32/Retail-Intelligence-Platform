import React from 'react';

export default function CategoryFilter({ categories, activeCategory, onSelectCategory }) {
  return (
    <div style={{ margin: '15px 0' }}>
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          style={{
            marginRight: '10px',
            padding: '8px 12px',
            backgroundColor: activeCategory === category ? '#007bff' : '#f0f0f0',
            color: activeCategory === category ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {category}
        </button>
      ))}
    </div>
  );
}