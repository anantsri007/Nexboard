import React from 'react';
import { salesData, metricsData } from '../data/mockData';
import '../styles/Dashboard.css';

const Dashboard = ({ darkMode }) => {
  return (
    <div className={`content ${darkMode ? 'dark' : ''}`}>
      <div className="breadcrumb">
        <h2>Dashboard</h2>
      </div>
      
      <div className="dashboard-row">
        <div className="dashboard-col-8">
          <div className="card sales-target-card">
            <div className="card-body">
              <h5>Sales Target</h5>
              <p>in Progress</p>
              <h3>$231,032,444</h3>
              <div className="progress-container">
                <div className="progress">
                  <div className="progress-bar" style={{width: '75%'}}></div>
                </div>
                <span className="target-amount">$500,000,00</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="dashboard-col-4">
          <div className="metrics-grid">
            <div className="metric-card">
              <h6>Total Revenue</h6>
              <h3>{metricsData.totalRevenue.value}</h3>
              <span className={`metric-change ${metricsData.totalRevenue.trend}`}>
                {metricsData.totalRevenue.change}
              </span>
              <small>From last week</small>
            </div>
            <div className="metric-card">
              <h6>Total Customer</h6>
              <h3>{metricsData.totalCustomer.value}</h3>
              <span className={`metric-change ${metricsData.totalCustomer.trend}`}>
                {metricsData.totalCustomer.change}
              </span>
              <small>From last week</small>
            </div>
            <div className="metric-card">
              <h6>Total Transaction</h6>
              <h3>{metricsData.totalTransaction.value}</h3>
              <span className={`metric-change ${metricsData.totalTransaction.trend}`}>
                {metricsData.totalTransaction.change}
              </span>
              <small>From last week</small>
            </div>
            <div className="metric-card">
              <h6>Total Product</h6>
              <h3>{metricsData.totalProduct.value}</h3>
              <span className={`metric-change ${metricsData.totalProduct.trend}`}>
                {metricsData.totalProduct.change}
              </span>
              <small>From last week</small>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-row">
        <div className="dashboard-col-8">
          <div className="card">
            <div className="card-header">
              <h5>Your Sales this year</h5>
              <button className="btn btn-sm">Show All</button>
            </div>
            <div className="card-body">
              <div className="chart-legend">
                <span className="legend-item">
                  <span className="legend-color green"></span>
                  Average Sales Value
                </span>
                <span className="legend-item">
                  <span className="legend-color blue"></span>
                  Average item perSale
                </span>
              </div>
              <div className="chart-values">
                <span className="chart-value">$211,411,223</span>
                <span className="chart-value highlight">$339,091,888</span>
              </div>
              <div className="chart-placeholder">
                <svg width="100%" height="200" viewBox="0 0 600 200">
                  <polyline
                    fill="none"
                    stroke="#4CAF50"
                    strokeWidth="3"
                    points="0,150 50,120 100,130 150,110 200,100 250,90 300,80 350,85 400,75 450,70 500,60 550,50 600,45"
                  />
                  <polyline
                    fill="none"
                    stroke="#2196F3"
                    strokeWidth="3"
                    points="0,170 50,140 100,150 150,130 200,120 250,110 300,100 350,105 400,95 450,90 500,80 550,70 600,65"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
        
        <div className="dashboard-col-4">
          <div className="card promo-card">
            <div className="card-body">
              <h5>Increase your sales</h5>
              <p>Effortlessly track your progress in SkyRocket your Sales! Unleash the Potential of Your Business and Achieve Remarkable Growth.</p>
              <button className="btn btn-light">Learn More</button>
            </div>
          </div>
          
          <div className="card">
            <div className="card-header">
              <div>
                <h6>Customer Growth</h6>
                <small>3 Province</small>
              </div>
              <button className="btn btn-sm">Show All</button>
            </div>
            <div className="card-body">
              <div className="growth-stats">
                <span className="growth-item">
                  <span className="growth-dot green"></span>
                  East Java (50%)
                </span>
                <span className="growth-item">
                  <span className="growth-dot red"></span>
                  Kalimantan (50%)
                </span>
                <span className="growth-item">
                  <span className="growth-dot yellow"></span>
                  Bali (45%)
                </span>
              </div>
              <div className="map-placeholder">
                🗺️ Map View
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-row">
        <div className="dashboard-col-12">
          <div className="card">
            <div className="card-header">
              <h5>Product Popular</h5>
              <button className="btn btn-sm">Show All</button>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Sales</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {salesData.map((item, index) => (
                      <tr key={index}>
                        <td>
                          <div className="product-info">
                            <div className="product-image">📦</div>
                            <div className="product-details">
                              <div>{item.id}</div>
                              <div className="text-muted">{item.product}</div>
                            </div>
                          </div>
                        </td>
                        <td>{item.price}</td>
                        <td>{item.sales}</td>
                        <td>
                          <span className="badge bg-success">{item.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;