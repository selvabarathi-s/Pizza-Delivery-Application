import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [address, setAddress] = useState({ street: '', city: '', postalCode: '' });
  const [loading, setLoading] = useState(false);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('cart') || '[]');
    if (items.length === 0) navigate('/customizer');
    setCartItems(items);
  }, [navigate]);

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const placeOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // 1. Save order to backend
      const orderData = {
        orderItems: cartItems,
        deliveryAddress: address,
        paymentMethod: 'Razorpay',
        totalPrice: total
      };
      
      const { data: order } = await axios.post('/orders', orderData);

      // 2. Load Razorpay
      const res = await loadRazorpayScript();
      if (!res) {
        alert("Razorpay SDK failed to load. Are you online?");
        setLoading(false);
        return;
      }

      // 3. Create Razorpay order
      const { data: rzpOrder } = await axios.post('/payment/order', { orderId: order._id });

      // 4. Fetch Key ID
      const { data: config } = await axios.get('/payment/config');

      // 5. Open Razorpay Checkout
      const options = {
        key: config.keyId,
        amount: rzpOrder.amount,
        currency: rzpOrder.currency,
        name: "Pizza Delivery",
        description: "Payment for your delicious pizza",
        order_id: rzpOrder.id,
        handler: async function (response) {
          try {
            await axios.post('/payment/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              orderId: order._id
            });
            localStorage.removeItem('cart');
            navigate('/dashboard');
          } catch (err) {
            alert('Payment Verification Failed!');
            console.error(err);
          }
        },
        prefill: {
          name: user?.name || "Customer",
          email: user?.email || "email@example.com",
        },
        theme: {
          color: "#ff6b6b"
        }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (error) {
      console.error(error);
      alert('Error placing order');
    }
    setLoading(false);
  };

  return (
    <div className="checkout-container" style={{maxWidth:'800px', margin:'0 auto', padding:'2rem'}}>
      <h2 className="title" style={{marginBottom:'2rem'}}>Checkout</h2>
      <div className="builder-layout" style={{gridTemplateColumns:'1fr 1fr'}}>
        <div className="address-panel glassmorphism" style={{padding:'2rem'}}>
          <h3>Delivery Address</h3>
          <form style={{marginTop:'1.5rem', display:'flex', flexDirection:'column', gap:'1rem'}}>
            <div className="input-group">
              <label>Street Address</label>
              <input type="text" required value={address.street} onChange={e => setAddress({...address, street: e.target.value})} />
            </div>
            <div className="input-group">
              <label>City</label>
              <input type="text" required value={address.city} onChange={e => setAddress({...address, city: e.target.value})} />
            </div>
            <div className="input-group">
              <label>Postal Code</label>
              <input type="text" required value={address.postalCode} onChange={e => setAddress({...address, postalCode: e.target.value})} />
            </div>
          </form>
        </div>
        <div className="summary-panel glassmorphism" style={{padding:'2rem'}}>
          <h3>Order Summary</h3>
          <div style={{marginTop:'1.5rem', marginBottom:'1.5rem'}}>
            <p><strong>Items:</strong> {cartItems.length}</p>
            <p><strong>Total:</strong> ₹{total}</p>
          </div>
          <button 
             className="btn-primary" 
             onClick={placeOrder} 
             disabled={loading || !address.street || !address.city || !address.postalCode}
             style={{width:'100%'}}
          >
            {loading ? 'Processing...' : `Pay ₹${total} with Razorpay`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
