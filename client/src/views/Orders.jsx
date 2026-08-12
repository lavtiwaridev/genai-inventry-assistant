import React, { useState, useEffect } from 'react';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import api from '../services/api';

const Orders = ({ userRole }) => {
  const [data, setData] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  
  const [formData, setFormData] = useState({ supplier_id: '', product_id: '', quantity: '', status: 'Pending' });

  const columns = [
    { header: 'Order ID', accessor: 'id' },
    { header: 'Supplier ID', accessor: 'supplier_id' },
    { header: 'Product ID', accessor: 'product_id' },
    { header: 'Quantity', accessor: 'quantity' },
    { header: 'Status', accessor: 'status' }
  ];

  const loadData = async () => {
    try {
      const items = await api.getAll('orders');
      setData(items);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAdd = () => {
    setEditingRecord(null);
    setFormData({ supplier_id: '', product_id: '', quantity: '', status: 'Pending' });
    setIsModalOpen(true);
  };

  const handleEdit = (row) => {
    setEditingRecord(row);
    setFormData({ supplier_id: row.supplier_id, product_id: row.product_id, quantity: row.quantity, status: row.status });
    setIsModalOpen(true);
  };

  const handleDelete = async (row) => {
    if (window.confirm(`Are you sure you want to delete order #${row.id}?`)) {
      try {
        await api.remove('orders', row.id);
        loadData();
      } catch (err) {
        alert(err.message);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingRecord) {
        await api.update('orders', editingRecord.id, formData);
      } else {
        await api.create('orders', formData);
      }
      setIsModalOpen(false);
      loadData();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <DataTable 
        title="Orders Management"
        columns={columns}
        data={data}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAdd={handleAdd}
        userRole={userRole}
      />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title={editingRecord ? "Edit Order" : "Add Order"}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Supplier ID</label>
            <input type="number" required className="input-field" value={formData.supplier_id} onChange={e => setFormData({...formData, supplier_id: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Product ID</label>
            <input type="number" required className="input-field" value={formData.product_id} onChange={e => setFormData({...formData, product_id: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Quantity</label>
            <input type="number" required className="input-field" value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Status</label>
            <select className="input-field" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
          <div className="modal-action-bar">
            <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save Changes</button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default Orders;
