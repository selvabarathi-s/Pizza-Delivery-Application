import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(items);
  }, []);

  const removeFromCart = (id) => {
    const updated = cartItems.filter(item => item.id !== id);
    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="cart-container" style={{maxWidth: '800px', margin: '0 auto', padding: '2rem'}}>
      <h2 className="title" style={{marginBottom: '2rem'}}>Your Cart</h2>
      {cartItems.length === 0 ? (
        <div className="glassmorphism" style={{padding: '2rem', textAlign: 'center'}}>
          <h3>Your cart is empty</h3>
          <p className="subtitle">Go craft an amazing pizza!</p>
          <button className="btn-primary" onClick={() => navigate('/customizer')}>Build Pizza</button>
        </div>
      ) : (
        <div className="cart-content">
          {cartItems.map((item, index) => (
            <div key={item.id} className="cart-item glassmorphism" style={{display: 'flex', justifyContent: 'space-between', padding: '1.5rem', marginBottom: '1rem', alignItems: 'center'}}>
              <div>
                <h4>Pizza {index + 1}</h4>
                <div style={{fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.5rem', maxWidth:'400px'}}>
                  {item.details.map(d => d.name).join(', ')}
                </div>
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: '1.5rem'}}>
                <span style={{fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--success)'}}>₹{item.price}</span>
                <button className="btn-secondary" onClick={() => removeFromCart(item.id)} style={{color: 'var(--error)', borderColor: 'var(--error)'}}>Remove</button>
              </div>
            </div>
          ))}
          <div className="glassmorphism" style={{padding: '2rem', marginTop: '2rem', textAlign: 'right'}}>
            <h3 style={{marginBottom:'1rem'}}>Total: ₹{total}</h3>
            <button className="btn-primary" onClick={handleCheckout} style={{width: '100%', maxWidth: '300px'}}>Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
