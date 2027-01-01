
import React from 'react';

export default function SearchBar({ value, onChange, placeholder = "Search..." }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)} // Sends updated text directly to parent
      style={{ padding: '8px', width: '250px' }}
    />
  );
}