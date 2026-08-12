import React, { useState, useEffect } from 'react';
import { Package, AlertTriangle, Clock, AlertCircle } from 'lucide-react';
import api from '../services/api';
import DataTable from '../components/DataTable';
import './Dashboard.css';

const Dashboard = () => {
  const [counts, setCounts] = useState({
    products: 0,
    lowStock: 0,
    pendingOrders: 0,
    delayedOrders: 0
  });
  
  const [tableData, setTableData] = useState({
    lowStock: [],
    pendingOrders: [],
    delayedOrders: []
  });
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const [products, inventory, orders] = await Promise.all([
          api.getAll('products'),
          api.getAll('inventory'),
          api.getAll('orders')
        ]);

        const lowStockItems = inventory.filter(i => i.quantity < (i.minimum_stock || 0));
        const pendingOrderItems = orders.filter(o => o.status === 'Pending');
        
        // Simulating delayed orders logic
        const delayedCount = Math.floor(pendingOrderItems.length / 3);
        const delayedOrderItems = pendingOrderItems.slice(0, delayedCount).map(o => ({...o, status: 'Delayed'}));

        setCounts({
          products: products.length,
          lowStock: lowStockItems.length,
          pendingOrders: pendingOrderItems.length,
          delayedOrders: delayedCount
        });
        
        setTableData({
          lowStock: lowStockItems,
          pendingOrders: pendingOrderItems,
          delayedOrders: delayedOrderItems
        });
      } catch (err) {
        console.error("Failed to load dashboard metrics", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
  }, []);

  const metrics = [
    { title: 'Total Products', value: counts.products, icon: Package, color: 'var(--accent-primary)' },
    { title: 'Low Stock', value: counts.lowStock, icon: AlertTriangle, color: '#f59e0b' },
    { title: 'Pending Orders', value: counts.pendingOrders, icon: Clock, color: '#10b981' },
    { title: 'Delayed Orders', value: counts.delayedOrders, icon: AlertCircle, color: 'var(--danger-color)' }
  ];

  const inventoryColumns = [
    { header: 'Product ID', accessor: 'product_id' },
    { header: 'Location', accessor: 'location' },
    { header: 'Qty', accessor: 'quantity' },
    { header: 'Min Stock', accessor: 'minimum_stock' }
  ];

  const orderColumns = [
    { header: 'Order ID', accessor: 'id' },
    { header: 'Supplier ID', accessor: 'supplier_id' },
    { header: 'Product ID', accessor: 'product_id' },
    { header: 'Qty', accessor: 'quantity' },
    { header: 'Status', accessor: 'status' }
  ];

  return (
    <div>
      <h2 className="title">Dashboard Overview</h2>
      
      {loading ? (
        <p className="dashboard-loading">Loading live metrics...</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div className="dashboard-grid">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <div className="metric-card" key={index}>
                  <div className="metric-icon">
                    <span className="metric-title">{metric.title}</span>
                    <Icon size={20} style={{ color: metric.color }} />
                  </div>
                  <div className="metric-value">{metric.value}</div>
                </div>
              );
            })}
          </div>
          
          <div className="dashboard-tables-container">
            <div className="dashboard-table-wrapper">
               <DataTable 
                 title="Low Stock Items" 
                 columns={inventoryColumns} 
                 data={tableData.lowStock} 
                 userRole="Staff" 
               />
            </div>
            
            <div className="dashboard-table-wrapper">
               <DataTable 
                 title="Pending Orders" 
                 columns={orderColumns} 
                 data={tableData.pendingOrders} 
                 userRole="Staff" 
               />
            </div>
            
            <div className="dashboard-table-wrapper">
               <DataTable 
                 title="Delayed Orders" 
                 columns={orderColumns} 
                 data={tableData.delayedOrders} 
                 userRole="Staff" 
               />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
