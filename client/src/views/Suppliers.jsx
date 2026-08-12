import React, { useState, useEffect } from 'react';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import api from '../services/api';

const Suppliers = ({ userRole }) => {
  const [data, setData] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  
  const [formData, setFormData] = useState({ name: '', contact_email: '', phone: '', address: '' });

  const columns = [
    { header: 'ID', accessor: 'id' },
    { header: 'Name', accessor: 'name' },
    { header: 'Email', accessor: 'contact_email' },
    { header: 'Phone', accessor: 'phone' },
    { header: 'Address', accessor: 'address' }
  ];

  const loadData = async () => {
    try {
      const items = await api.getAll('suppliers');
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
    setFormData({ name: '', contact_email: '', phone: '', address: '' });
    setIsModalOpen(true);
  };

  const handleEdit = (row) => {
    setEditingRecord(row);
    setFormData({ name: row.name, contact_email: row.contact_email, phone: row.phone, address: row.address });
    setIsModalOpen(true);
  };

  const handleDelete = async (row) => {
    if (window.confirm(`Are you sure you want to delete ${row.name}?`)) {
      try {
        await api.remove('suppliers', row.id);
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
        await api.update('suppliers', editingRecord.id, formData);
      } else {
        await api.create('suppliers', formData);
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
        title="Suppliers Management"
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
        title={editingRecord ? "Edit Supplier" : "Add Supplier"}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input required className="input-field" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Contact Email</label>
            <input type="email" required className="input-field" value={formData.contact_email} onChange={e => setFormData({...formData, contact_email: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input className="input-field" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Address</label>
            <input className="input-field" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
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

export default Suppliers;
