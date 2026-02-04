import React, { useState } from 'react';
import { db } from '../../firebase/config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const OrderForm = ({ onComplete, products }) => {
  const [order, setOrder] = useState({
    productId: '',
    quantity: 1,
    supplier: '',
    status: 'Pending'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const selectedProduct = products.find(p => p.id === order.productId);
    
    try {
      await addDoc(collection(db, "orders"), {
        ...order,
        productName: selectedProduct?.name || 'Unknown',
        date: serverTimestamp()
      });
      onComplete();
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div className="card" style={{padding: '20px', marginBottom: '20px'}}>
      <h3>Create Purchase Order</h3>
      <form onSubmit={handleSubmit} className="form-container">
        <select 
          onChange={e => setOrder({...order, productId: e.target.value})}
          required
        >
          <option value="">Select Product</option>
          {products.map(p => (
            <option key={p.id} value={p.id}>{p.name} (Stock: {p.quantity})</option>
          ))}
        </select>
        
        <input 
          type="number" 
          placeholder="Quantity" 
          min="1"
          onChange={e => setOrder({...order, quantity: parseInt(e.target.value)})}
          required 
        />
        
        <input 
          type="text" 
          placeholder="Supplier Name" 
          onChange={e => setOrder({...order, supplier: e.target.value})}
          required 
        />

        <button type="submit" style={{backgroundColor: '#3498db'}}>Place Order</button>
      </form>
    </div>
  );
};

export default OrderForm;