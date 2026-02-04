import React, { useState } from 'react';
import { db } from '../../firebase/config';
import { collection, addDoc, updateDoc, doc } from 'firebase/firestore';

const ProductForm = ({ existingProduct, onComplete }) => {
  const [formData, setFormData] = useState(existingProduct || {
    name: '', sku: '', category: '', supplier: '', price: 0, quantity: 0
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (existingProduct?.id) {
        await updateDoc(doc(db, "products", existingProduct.id), formData);
      } else {
        await addDoc(collection(db, "products"), formData);
      }
      onComplete();
    } catch (err) {
      alert("Error saving product: " + err.message);
    }
  };

  return (
    <div className="card" style={{ marginBottom: '20px' }}>
      <h3>{existingProduct ? 'Edit Product' : 'Add New Product'}</h3>
      <form className="form-container" onSubmit={handleSubmit}>
        <input type="text" placeholder="Product Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
        <input type="text" placeholder="SKU" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} required />
        <input type="text" placeholder="Category" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} required />
        <input type="number" placeholder="Price" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} required />
        <input type="number" placeholder="Quantity" value={formData.quantity} onChange={e => setFormData({...formData, quantity: Number(e.target.value)})} required />
        <button type="submit">{existingProduct ? 'Update' : 'Add'} Product</button>
      </form>
    </div>
  );
};

export default ProductForm;