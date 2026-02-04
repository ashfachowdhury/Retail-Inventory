import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import ProductForm from '../components/inventory/ProductForm';

const Inventory = () => {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState(null);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "products"), (snap) => {
      setProducts(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return unsub;
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Delete product?")) {
      await deleteDoc(doc(db, "products", id));
    }
  };

  return (
    <div>
      <div style={{display: 'flex', justifyContent: 'space-between'}}>
        <h2>Inventory</h2>
        <button onClick={() => {setEditProduct(null); setShowForm(!showForm)}}>
          {showForm ? 'Close' : 'Add Product'}
        </button>
      </div>

      {showForm && (
        <ProductForm 
          existingProduct={editProduct} 
          onComplete={() => {setShowForm(false); setEditProduct(null);}} 
        />
      )}

      <table className="table">
        <thead>
          <tr>
            <th>SKU</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.sku}</td>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>${p.price}</td>
              <td>{p.quantity}</td>
              <td>
                <button onClick={() => {setEditProduct(p); setShowForm(true)}}>Edit</button>
                <button className="delete" onClick={() => handleDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Inventory;