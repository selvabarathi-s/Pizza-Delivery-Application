import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get('/orders/myorders');
        setOrders(data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to load orders', error);
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div style={{textAlign:'center', marginTop:'50px'}}>Loading your orders...</div>;

  return (
    <div className="dashboard-container" style={{maxWidth: '1000px', margin: '0 auto', padding: '2rem'}}>
      <h2 className="title" style={{marginBottom: '2rem'}}>Welcome, {user?.name}</h2>
      
      <h3>Your Recent Orders</h3>
      {orders.length === 0 ? (
        <div className="glassmorphism" style={{padding: '2rem', textAlign: 'center', marginTop: '1rem'}}>
          <p className="subtitle">You haven't ordered any pizzas yet!</p>
        </div>
      ) : (
        <div className="orders-list" style={{marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem'}}>
          {orders.map(order => (
            <div key={order._id} className="order-card glassmorphism" style={{padding: '1.5rem'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem', marginBottom: '1rem'}}>
                <div>
                  <strong>Order ID:</strong> {order._id} <br/>
                  <span style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div style={{textAlign: 'right'}}>
                  <strong>Total:</strong> ₹{order.totalPrice} <br/>
                  <span style={{
                    color: order.isPaid ? 'var(--success)' : 'var(--error)',
                    fontWeight: 'bold',
                    fontSize: '0.9rem'
                  }}>
                    {order.isPaid ? 'PAID' : 'PENDING PAYMENT'}
                  </span>
                </div>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <div>
                  <strong>Items:</strong> {order.orderItems?.length || 0} Pizza(s)
                </div>
                <div className="status-badge" style={{
                  background: order.orderStatus === 'Delivered' ? 'rgba(85,239,196,0.2)' : 'rgba(255,234,167,0.2)',
                  color: order.orderStatus === 'Delivered' ? 'var(--success)' : '#fdcb6e',
                  padding: '0.5rem 1rem',
                  borderRadius: '20px',
                  fontWeight: 'bold',
                  fontSize: '0.9rem'
                }}>
                  {order.orderStatus}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
