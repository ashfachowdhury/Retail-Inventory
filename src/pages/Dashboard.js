import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, getDocs } from 'firebase/firestore';
import { seedDatabase } from '../firebase/seed'; // Import the seed function

const Dashboard = () => {
  const [stats, setStats] = useState({ products: 0, lowStock: 0, orders: 0 });

  const fetchData = async () => {
    const pSnap = await getDocs(collection(db, "products"));
    const oSnap = await getDocs(collection(db, "orders"));
    const items = pSnap.docs.map(d => d.data());
    
    setStats({
      products: items.length,
      lowStock: items.filter(i => i.quantity < 10).length,
      orders: oSnap.docs.length
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSeed = async () => {
    await seedDatabase();
    fetchData(); // Refresh stats after seeding
  };

  return (
    <div>
      <h2>Dashboard Overview</h2>
      
      {/* SEED BUTTON - Click this once to upload your 20 products */}
      <div style={{ marginBottom: '20px', padding: '15px', background: '#e8f4fd', borderRadius: '8px' }}>
        <p><strong>Setup:</strong> Need to populate the inventory with your JSON data?</p>
        <button onClick={handleSeed} style={{ backgroundColor: '#27ae60', padding: '10px 20px' }}>
          🚀 Upload Initial Inventory Data
        </button>
      </div>

      <div className="card-grid">
        <div className="card"><h3>Total Products</h3><p>{stats.products}</p></div>
        <div className="card" style={{borderLeft: '5px solid #e74c3c'}}>
          <h3>Low Stock Items</h3><p>{stats.lowStock}</p>
        </div>
        <div className="card"><h3>Total Orders</h3><p>{stats.orders}</p></div>
      </div>
    </div>
  );
};

export default Dashboard;