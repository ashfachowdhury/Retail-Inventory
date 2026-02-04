import React from 'react';

const OrderList = ({ orders }) => {
  return (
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
        {orders.map(o => (
          <tr key={o.id}>
            <td>{o.date?.toDate().toLocaleDateString() || 'Pending...'}</td>
            <td>{o.productName}</td>
            <td>{o.quantity}</td>
            <td>{o.supplier}</td>
            <td>
              <span className={`status-badge ${o.status.toLowerCase()}`}>
                {o.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default OrderList;