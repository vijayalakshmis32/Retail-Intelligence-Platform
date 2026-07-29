import React, { useState } from 'react';
import AdvancedSearch from '../components/sales/AdvancedSearch';
import SalesForm from '../components/sales/SalesForm';

const INITIAL_SALES = [
  {
    saleId: 'SALE-101',
    date: '2026-03-01',
    paymentStatus: 'Paid',
    items: [{ id: 1, name: 'Pencil', category: 'Stationery', price: 5 }]
  },
  {
    saleId: 'SALE-102',
    date: '2026-03-02',
    paymentStatus: 'Due',
    items: [
      { id: 2, name: 'Lux Soap', category: 'Body Care', price: 38 },
      { id: 3, name: 'Clinic Plus', category: 'Hair', price: 10 }
    ]
  }
];

export default function Product() {
  const [salesList, setSalesList] = useState(INITIAL_SALES);
  const [search, setSearch] = useState({ type: 'productName', value: '' });
  const [showForm, setShowForm] = useState(false);

  const categories = ['Body Care', 'Stationery', 'Hair', 'Grocery'];

  const generateNextSaleId = () => {
    const nextNumber = 101 + salesList.length;
    return `SALE-${nextNumber}`;
  };

  const handleAddSale = (newSale) => {
    setSalesList([newSale, ...salesList]);
    setShowForm(false);
  };

  const dashboardStats = salesList.reduce(
    (acc, sale) => {
      const saleTotal = sale.items.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
      acc.totalSalesCount += 1;
      acc.totalRevenue += saleTotal;

      if (sale.paymentStatus === 'Due') {
        acc.totalDue += saleTotal;
      } else if (sale.paymentStatus === 'Paid') {
        acc.totalPaid += saleTotal;
      }
      return acc;
    },
    { totalSalesCount: 0, totalRevenue: 0, totalDue: 0, totalPaid: 0 }
  );

  const filteredSales = salesList.filter((sale) => {
    if (!search.value) return true;
    const query = search.value.toLowerCase().trim();

    switch (search.type) {
      case 'saleId':
        return sale.saleId.toLowerCase().includes(query);
      case 'productName':
        return sale.items.some((item) => item.name.toLowerCase().includes(query));
      case 'category':
        return sale.items.some((item) => item.category.toLowerCase() === query);
      case 'date':
        return sale.date === search.value;
      default:
        return true;
    }
  });

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <h1>Sales Management</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{ padding: '10px 16px', backgroundColor: showForm ? '#6c757d' : '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          {showForm ? 'Close Form' : '+ Record New Sale'}
        </button>
      </div>

      {/* DASHBOARD METRICS IN RUPEES (₹) */}
      <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
        <div style={{ flex: 1, padding: '15px', background: '#e3f2fd', borderRadius: '6px' }}>
          <span style={{ fontSize: '12px', color: '#555' }}>Total Sales Recorded</span>
          <h2 style={{ margin: '5px 0' }}>{dashboardStats.totalSalesCount}</h2>
        </div>
        <div style={{ flex: 1, padding: '15px', background: '#e8f5e9', borderRadius: '6px' }}>
          <span style={{ fontSize: '12px', color: '#555' }}>Total Revenue</span>
          <h2 style={{ margin: '5px 0', color: '#2e7d32' }}>₹{dashboardStats.totalRevenue}</h2>
        </div>
        <div style={{ flex: 1, padding: '15px', background: '#ffebee', borderRadius: '6px' }}>
          <span style={{ fontSize: '12px', color: '#555' }}>Outstanding Due</span>
          <h2 style={{ margin: '5px 0', color: '#c62828' }}>₹{dashboardStats.totalDue}</h2>
        </div>
      </div>

      {showForm && (
        <SalesForm
          onAddSale={handleAddSale}
          nextSaleId={generateNextSaleId()}
          categories={categories}
        />
      )}

      <AdvancedSearch onSearch={setSearch} categories={categories} />

      {/* SALES TABLE WITH RUPEE PRICES */}
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px', border: '1px solid #ddd' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0', textAlign: 'left', borderBottom: '2px solid #ccc' }}>
            <th style={{ padding: '10px', borderRight: '1px solid #ddd' }}>Sale ID</th>
            <th style={{ padding: '10px', borderRight: '1px solid #ddd' }}>Date</th>
            <th style={{ padding: '10px', borderRight: '1px solid #ddd' }}>Status</th>
            <th style={{ padding: '10px', borderRight: '1px solid #ddd' }}>Product Name</th>
            <th style={{ padding: '10px', borderRight: '1px solid #ddd' }}>Category</th>
            <th style={{ padding: '10px' }}>Price (₹)</th>
          </tr>
        </thead>
        <tbody>
          {filteredSales.length > 0 ? (
            filteredSales.map((sale) => {
              const rowCount = sale.items.length;
              return sale.items.map((item, itemIdx) => (
                <tr key={`${sale.saleId}-${item.id}`} style={{ borderBottom: '1px solid #ddd' }}>
                  {itemIdx === 0 && (
                    <>
                      <td rowSpan={rowCount} style={{ padding: '10px', fontWeight: 'bold', borderRight: '1px solid #ddd', backgroundColor: '#fafafa', verticalAlign: 'top' }}>
                        {sale.saleId}
                      </td>
                      <td rowSpan={rowCount} style={{ padding: '10px', borderRight: '1px solid #ddd', backgroundColor: '#fafafa', verticalAlign: 'top' }}>
                        {sale.date}
                      </td>
                      <td rowSpan={rowCount} style={{ padding: '10px', borderRight: '1px solid #ddd', backgroundColor: '#fafafa', verticalAlign: 'top' }}>
                        <span style={{
                          padding: '4px 8px',
                          borderRadius: '12px',
                          fontSize: '12px',
                          fontWeight: 'bold',
                          color: 'white',
                          backgroundColor: sale.paymentStatus === 'Paid' ? '#28a745' : sale.paymentStatus === 'Due' ? '#dc3545' : '#ffc107'
                        }}>
                          {sale.paymentStatus}
                        </span>
                      </td>
                    </>
                  )}

                  <td style={{ padding: '10px', borderRight: '1px solid #ddd' }}>{item.name}</td>
                  <td style={{ padding: '10px', borderRight: '1px solid #ddd' }}>{item.category}</td>
                  <td style={{ padding: '10px', fontWeight: 'bold' }}>₹{item.price}</td>
                </tr>
              ));
            })
          ) : (
            <tr>
              <td colSpan="6" style={{ padding: '20px', textAlign: 'center' }}>
                No matching sales records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}