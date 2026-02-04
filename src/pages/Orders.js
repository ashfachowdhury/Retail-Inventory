import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import OrderForm from '../components/orders/OrderForm';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const fetchData = async () => {
    // Fetch Products for the dropdown
    const pSnap = await getDocs(collection(db, "products"));
    setProducts(pSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));

    // Fetch Orders
    const oQuery = query(collection(db, "orders"), orderBy("date", "desc"));
    const oSnap = await getDocs(oQuery);
    setOrders(oSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <h2>Purchase Orders</h2>
        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Close' : 'New Order'}
        </button>
      </div>

      {showForm && <OrderForm products={products} onComplete={() => {
        setShowForm(false);
        fetchData();
      }} />}

      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Product</th>
            <th>Qty</th>
            <th>Supplier</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.id}>
              <td>{order.date?.toDate().toLocaleDateString()}</td>
              <td>{order.productName}</td>
              <td>{order.quantity}</td>
              <td>{order.supplier}</td>
              <td>
                <span className={`badge ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;