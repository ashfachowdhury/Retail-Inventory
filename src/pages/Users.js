import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, onSnapshot } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';

const Users = () => {
  const [users, setUsers] = useState([]);
  const { signup } = useAuth();
  const [newUser, setNewUser] = useState({ email: '', password: '', role: 'staff' });

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "users"), (snap) => {
      setUsers(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return unsub;
  }, []);

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await signup(newUser.email, newUser.password, newUser.role);
      setNewUser({ email: '', password: '', role: 'staff' });
      alert("User created successfully");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div>
      <h2>User Management (Admin)</h2>
      <form onSubmit={handleAddUser} className="form-container">
        <input type="email" placeholder="Email" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} required />
        <input type="password" placeholder="Password" value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} required />
        <select value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})}>
          <option value="staff">Staff</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit">Create User</button>
      </form>

      <table className="table">
        <thead>
          <tr>
            <th>Email</th>
            <th>Role</th>
            <th>Created</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>{u.createdAt?.toDate().toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;