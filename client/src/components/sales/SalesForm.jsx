// components/SalesForm.js
import React, { useState } from 'react';

export default function SalesForm({ onAddSale, nextSaleId, categories = [] }) {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [paymentStatus, setPaymentStatus] = useState('Paid'); // Default: Paid

  // Dynamic Product Items
  const [items, setItems] = useState([
    { id: Date.now(), name: '', category: categories[0] || 'General', price: '' }
  ]);

  const handleItemChange = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const handleAddItemRow = () => {
    setItems((prev) => [
      ...prev,
      { id: Date.now(), name: '', category: categories[0] || 'General', price: '' }
    ]);
  };

  const handleRemoveItemRow = (index) => {
    if (items.length === 1) return;
    setItems(items.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formattedItems = items.map((item) => ({
      ...item,
      price: Number(item.price) || 0
    }));

    // Pass new sale object to parent
    onAddSale({
      saleId: nextSaleId, // Auto-generated ID
      date,
      paymentStatus,
      items: formattedItems
    });

    // Reset Form
    setItems([{ id: Date.now(), name: '', category: categories[0] || 'General', price: '' }]);
    setPaymentStatus('Paid');
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '16px', borderRadius: '8px', marginBottom: '24px', backgroundColor: '#fdfdfd' }}>
      <h3>Record Sale <span style={{ color: '#007bff' }}>({nextSaleId})</span></h3>

      {/* Sale Info Bar */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '16px', flexWrap: 'wrap' }}>
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold' }}>Sale ID (Auto):</label>
          <input
            type="text"
            value={nextSaleId}
            disabled
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: '#e9ecef', fontWeight: 'bold' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold' }}>Date:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            required
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold' }}>Payment Status:</label>
          <select
            value={paymentStatus}
            onChange={(e) => setPaymentStatus(e.target.value)}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', fontWeight: 'bold' }}
          >
            <option value="Paid">✅ Paid</option>
            <option value="Due">⚠️ Due</option>
            <option value="Partial">⏳ Partial</option>
          </select>
        </div>
      </div>

      <h4>Product Items:</h4>
      {items.map((item, index) => (
        <div key={item.id} style={{ display: 'flex', gap: '10px', marginBottom: '8px' }}>
          <input
            type="text"
            placeholder="Product Name"
            value={item.name}
            onChange={(e) => handleItemChange(index, 'name', e.target.value)}
            style={{ padding: '8px', flex: '2', borderRadius: '4px', border: '1px solid #ccc' }}
            required
          />

          <select
            value={item.category}
            onChange={(e) => handleItemChange(index, 'category', e.target.value)}
            style={{ padding: '8px', flex: '1', borderRadius: '4px', border: '1px solid #ccc' }}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Price ($)"
            value={item.price}
            onChange={(e) => handleItemChange(index, 'price', e.target.value)}
            style={{ padding: '8px', width: '100px', borderRadius: '4px', border: '1px solid #ccc' }}
            required
          />

          {items.length > 1 && (
            <button type="button" onClick={() => handleRemoveItemRow(index)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>
              ✕
            </button>
          )}
        </div>
      ))}

      <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
        <button type="button" onClick={handleAddItemRow} style={{ padding: '8px 12px', cursor: 'pointer', border: '1px solid #007bff', color: '#007bff', background: 'white', borderRadius: '4px' }}>
          + Add Product Line
        </button>
        <button type="submit" style={{ padding: '8px 20px', cursor: 'pointer', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>
          Save Record
        </button>
      </div>
    </form>
  );
}