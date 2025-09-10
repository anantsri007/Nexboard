import React from 'react';
import { ordersData } from '../data/mockData';
import '../styles/OrdersTable.css';

const OrdersTable = ({ darkMode }) => {
  return (
    <div className={`content ${darkMode ? 'dark' : ''}`}>
      <div className="breadcrumb">
        Dashboard &gt; Orders &gt; <span className="text-primary">All Orders</span>
      </div>
      
      <div className="orders-header">
        <h2>Orders</h2>
        <div className="orders-actions">
          <div className="search-box">
            <input type="text" placeholder="Search for id, name product" />
            <i className="search-icon">🔍</i>
          </div>
          <button className="btn btn-outline-secondary">Filter</button>
          <button className="btn btn-outline-secondary">Export</button>
          <button className="btn btn-primary">New Order +</button>
        </div>
      </div>

      <div className="order-tabs">
        <button className="btn btn-primary active">All Orders (441)</button>
        <button className="btn btn-outline-secondary">Shipping (100)</button>
        <button className="btn btn-outline-secondary">Completed (300)</button>
        <button className="btn btn-outline-secondary">Cancel (41)</button>
      </div>

      <div className="card">
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th><input type="checkbox" /></th>
                <th>Product</th>
                <th>Customer</th>
                <th>Price</th>
                <th>Date</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {ordersData.map((order, index) => (
                <tr key={index}>
                  <td><input type="checkbox" /></td>
                  <td>
                    <div className="product-info">
                      <div className="product-image">📦</div>
                      <div className="product-details">
                        <div>{order.id}</div>
                        <div className="text-muted">{order.product}</div>
                      </div>
                    </div>
                  </td>
                  <td>{order.customer}</td>
                  <td>{order.price}</td>
                  <td>{order.date}</td>
                  <td>
                    <span className={`badge ${order.payment === 'Paid' ? 'bg-success' : 'bg-warning'}`}>
                      {order.payment}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${
                      order.status === 'Shipping' ? 'bg-primary' : 
                      order.status === 'Cancelled' ? 'bg-danger' : 'bg-secondary'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn btn-sm btn-outline-secondary">👁️</button>
                      <button className="btn btn-sm btn-outline-secondary">✏️</button>
                      <button className="btn btn-sm btn-outline-danger">🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="table-footer">
          <span>1 - 8 of 15 Pages</span>
          <div className="pagination-controls">
            The page on 
            <select className="form-select">
              <option>1</option>
            </select>
            <button className="btn btn-sm btn-outline-secondary">❮</button>
            <button className="btn btn-sm btn-outline-secondary">❯</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrdersTable;