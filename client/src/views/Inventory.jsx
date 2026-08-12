import React, { useState, useEffect } from 'react';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import api from '../services/api';

const Inventory = ({ userRole }) => {
  const [data, setData] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  
  // Form state
  const [formData, setFormData] = useState({ product_id: '', quantity: '', location: '' });

  const columns = [
    { header: 'ID', accessor: 'id' },
    { header: 'Product ID', accessor: 'product_id' },
    { header: 'Quantity', accessor: 'quantity' },
    { header: 'Location', accessor: 'location' },
    { header: 'Last Updated', accessor: 'last_updated' }
  ];

  const loadData = async () => {
    try {
      const items = await api.getAll('inventory');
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
    setFormData({ product_id: '', quantity: '', location: '' });
    setIsModalOpen(true);
  };

  const handleEdit = (row) => {
    setEditingRecord(row);
    setFormData({ product_id: row.product_id, quantity: row.quantity, location: row.location });
    setIsModalOpen(true);
  };

  const handleDelete = async (row) => {
    if (window.confirm(`Are you sure you want to delete this inventory record?`)) {
      try {
        await api.remove('inventory', row.id);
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
        await api.update('inventory', editingRecord.id, formData);
      } else {
        await api.create('inventory', formData);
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
        title="Inventory Management"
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
        title={editingRecord ? "Edit Inventory" : "Add Inventory Record"}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Product ID</label>
            <input type="number" required className="input-field" value={formData.product_id} onChange={e => setFormData({...formData, product_id: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Quantity</label>
            <input type="number" required className="input-field" value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Location</label>
            <input required className="input-field" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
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

export default Inventory;
