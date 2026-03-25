import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [tab, setTab] = useState('orders'); // 'orders' or 'inventory'
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (user && user.role !== 'admin') {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const fetchData = async () => {
    try {
      if (tab === 'orders') {
        const { data } = await axios.get('/orders');
        setOrders(data);
      } else {
        const { data } = await axios.get('/pizza/ingredients');
        setIngredients(data);
      }
    } catch (error) {
      console.error('Failed to load admin data', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [tab]);

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await axios.put(`/orders/${orderId}/status`, { status: newStatus });
      fetchData();
    } catch (error) {
      alert('Failed to update status');
    }
  };

  const handleUpdateStock = async (ingredientId, newStock) => {
    try {
      await axios.put(`/pizza/ingredients/${ingredientId}/stock`, { stock: newStock });
      fetchData();
    } catch (error) {
      alert('Failed to update stock');
    }
  };

  return (
    <div className="admin-container" style={{maxWidth: '1200px', margin: '0 auto', padding: '2rem'}}>
      <h2 className="title" style={{marginBottom: '2rem'}}>Admin Dashboard</h2>
      <div style={{display: 'flex', gap: '1rem', marginBottom: '2rem'}}>
        <button 
          className={tab === 'orders' ? 'btn-primary' : 'btn-secondary'} 
          onClick={() => setTab('orders')}
        >
          Manage Orders
        </button>
        <button 
          className={tab === 'inventory' ? 'btn-primary' : 'btn-secondary'} 
          onClick={() => setTab('inventory')}
        >
          Manage Inventory
        </button>
      </div>

      {tab === 'orders' && (
        <div className="orders-section glassmorphism" style={{padding: '2rem', overflowX: 'auto'}}>
          <h3>All Orders</h3>
          <table style={{width: '100%', minWidth: '800px', marginTop: '1rem', textAlign: 'left', borderCollapse: 'collapse'}}>
            <thead>
              <tr style={{borderBottom: '1px solid var(--glass-border)'}}>
                <th style={{padding: '1rem'}}>ID</th>
                <th style={{padding: '1rem'}}>User</th>
                <th style={{padding: '1rem'}}>Date</th>
                <th style={{padding: '1rem'}}>Total</th>
                <th style={{padding: '1rem'}}>Paid</th>
                <th style={{padding: '1rem'}}>Status</th>
                <th style={{padding: '1rem'}}>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order._id} style={{borderBottom: '1px solid var(--glass-border)'}}>
                  <td style={{padding: '1rem'}}>{order._id.substring(0, 10)}...</td>
                  <td style={{padding: '1rem'}}>{order.user?.name || 'Unknown'}</td>
                  <td style={{padding: '1rem'}}>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td style={{padding: '1rem'}}>₹{order.totalPrice}</td>
                  <td style={{padding: '1rem'}}>
                    {order.isPaid ? <span style={{color:'var(--success)'}}>Yes</span> : <span style={{color:'var(--error)'}}>No</span>}
                  </td>
                  <td style={{padding: '1rem'}}>{order.orderStatus}</td>
                  <td style={{padding: '1rem'}}>
                    {order.orderStatus !== 'Delivered' ? (
                      <select 
                        onChange={(e) => handleUpdateStatus(order._id, e.target.value)}
                        value={order.orderStatus}
                        style={{padding: '0.5rem', background: 'var(--secondary-color)', color: 'white', border: '1px solid var(--glass-border)', borderRadius: '4px'}}
                      >
                        <option value="Received">Received</option>
                        <option value="In Kitchen">In Kitchen</option>
                        <option value="Out for Delivery">Out for Delivery</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    ) : (<span>Complete</span>)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'inventory' && (
        <div className="inventory-section glassmorphism" style={{padding: '2rem', overflowX: 'auto'}}>
          <h3>Inventory Management</h3>
          <table style={{width: '100%', marginTop: '1rem', textAlign: 'left', borderCollapse: 'collapse'}}>
            <thead>
              <tr style={{borderBottom: '1px solid var(--glass-border)'}}>
                <th style={{padding: '1rem'}}>Name</th>
                <th style={{padding: '1rem'}}>Type</th>
                <th style={{padding: '1rem'}}>Price</th>
                <th style={{padding: '1rem'}}>Current Stock</th>
                <th style={{padding: '1rem'}}>Update Stock</th>
              </tr>
            </thead>
            <tbody>
              {ingredients.map(ing => (
                <tr key={ing._id} style={{borderBottom: '1px solid var(--glass-border)'}}>
                  <td style={{padding: '1rem'}}>{ing.name}</td>
                  <td style={{padding: '1rem'}}>{ing.type.toUpperCase()}</td>
                  <td style={{padding: '1rem'}}>₹{ing.price}</td>
                  <td style={{padding: '1rem', color: ing.stock < ing.threshold ? 'var(--error)' : 'inherit'}}>
                    {ing.stock}
                  </td>
                  <td style={{padding: '1rem', display: 'flex', gap: '0.5rem'}}>
                    <input 
                      type="number" 
                      id={`stock-${ing._id}`}
                      defaultValue={ing.stock}
                      style={{width: '80px', padding: '0.5rem', background: 'var(--secondary-color)', color: 'white', border: '1px solid var(--glass-border)', borderRadius: '4px'}}
                    />
                    <button 
                      className="btn-secondary"
                      onClick={() => handleUpdateStock(ing._id, document.getElementById(`stock-${ing._id}`).value)}
                    >
                      Save
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
