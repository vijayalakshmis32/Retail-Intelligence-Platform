import React, { useState } from 'react';
import ProductCard from '../components/stock/ProductCard';
import CategoryFilter from '../components/stock/CategoryFilter';
import SearchBar from '../components/stock/SearchBar';

const MOCK_PRODUCTS = [
  { id: 1, name: 'Pencil', category: 'Stationery', sellingPrice: 5, costPrice: 2, stockCount: 150 },
  { id: 2, name: 'Lux Soap', category: 'Body Care', sellingPrice: 38, costPrice: 28, stockCount: 8 },
  { id: 3, name: 'Clinic Plus Shampoo', category: 'Hair', sellingPrice: 10, costPrice: 6, stockCount: 45 },
  { id: 4, name: 'Tata Salt', category: 'Grocery', sellingPrice: 18, costPrice: 12, stockCount: 5 },
  { id: 5, name: 'Sharpener', category: 'Stationery', sellingPrice: 20, costPrice: 12, stockCount: 80 },
];

export default function Stocks() {
  const [productList, setProductList] = useState(MOCK_PRODUCTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Body Care', 'Stationery', 'Hair', 'Grocery'];

  // Total summary calculations
  const totalTypes = productList.length;
  const totalUnits = productList.reduce((sum, item) => sum + item.stockCount, 0);
  const totalCostValue = productList.reduce((sum, item) => sum + item.costPrice * item.stockCount, 0);
  const expectedRetailValue = productList.reduce((sum, item) => sum + item.sellingPrice * item.stockCount, 0);

  const filteredProducts = productList.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Stock & Inventory Management</h2>

      {/* Top Cards */}
      <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, padding: '16px', background: '#e8f0fe', borderRadius: '8px' }}>
          <span style={{ fontSize: '12px', color: '#174ea6' }}>Total Product Items</span>
          <h3 style={{ margin: '4px 0', color: '#174ea6' }}>{totalTypes} Types</h3>
        </div>
        <div style={{ flex: 1, padding: '16px', background: '#e6f4ea', borderRadius: '8px' }}>
          <span style={{ fontSize: '12px', color: '#137333' }}>Total Units in Stock</span>
          <h3 style={{ margin: '4px 0', color: '#137333' }}>{totalUnits} Units</h3>
        </div>
        <div style={{ flex: 1, padding: '16px', background: '#fef7e0', borderRadius: '8px' }}>
          <span style={{ fontSize: '12px', color: '#b06000' }}>Inventory Cost Value</span>
          <h3 style={{ margin: '4px 0', color: '#b06000' }}>₹{totalCostValue.toLocaleString('en-IN')}</h3>
        </div>
        <div style={{ flex: 1, padding: '16px', background: '#fce8e6', borderRadius: '8px' }}>
          <span style={{ fontSize: '12px', color: '#c5221f' }}>Expected Retail Value</span>
          <h3 style={{ margin: '4px 0', color: '#c5221f' }}>₹{expectedRetailValue.toLocaleString('en-IN')}</h3>
        </div>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Search stock items..." />
      </div>

      <CategoryFilter
        categories={categories}
        activeCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '10px', marginTop: '15px' }}>
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}