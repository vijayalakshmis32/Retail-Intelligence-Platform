// components/AdvancedSearch.js
import React, { useState } from 'react';

export default function AdvancedSearch({ onSearch, categories = [] }) {
  // 1. Track which search field the user wants to use
  const [searchType, setSearchType] = useState('productName'); // Options: 'productName', 'saleId', 'category', 'date'

  // 2. Track the search query value
  const [searchValue, setSearchValue] = useState('');

  // Handle type changes (resets search value when switching modes)
  const handleTypeChange = (e) => {
    setSearchType(e.target.value);
    setSearchValue(''); // Clear input on switch
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Pass search type and value back to parent
    onSearch({ type: searchType, value: searchValue });
  };

  const handleReset = () => {
    setSearchType('productName');
    setSearchValue('');
    onSearch({ type: 'productName', value: '' });
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' }}>
      
      {/* Step 1: Choose Search Criteria */}
      <select 
        value={searchType} 
        onChange={handleTypeChange}
        style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
      >
        <option value="productName">Product Name</option>
        <option value="saleId">Sale ID</option>
        <option value="category">Category</option>
        <option value="date">Date</option>
      </select>

      {/* Step 2: Dynamic Input (Changes based on selection above) */}
      {searchType === 'category' ? (
        <select
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          style={{ padding: '8px', minWidth: '200px', borderRadius: '4px', border: '1px solid #ccc' }}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      ) : searchType === 'date' ? (
        <input
          type="date"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          style={{ padding: '8px', minWidth: '200px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
      ) : (
        <input
          type="text"
          placeholder={searchType === 'saleId' ? "Enter Sale ID..." : "Enter Product Name..."}
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          style={{ padding: '8px', width: '220px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
      )}

      {/* Action Buttons */}
      <button 
        type="submit" 
        style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}
      >
        Search
      </button>

      <button 
        type="button" 
        onClick={handleReset} 
        style={{ padding: '8px 12px', cursor: 'pointer', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: '#f8f9fa' }}
      >
        Reset
      </button>
    </form>
  );
}