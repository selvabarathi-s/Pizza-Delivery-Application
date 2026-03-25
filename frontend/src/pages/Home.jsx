import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container" style={{textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-primary)'}}>
      <div className="hero glassmorphism" style={{maxWidth: '800px', margin: '0 auto', padding: '4rem 2rem', border: '1px solid var(--primary-color)'}}>
        <h1 style={{fontSize: '3.5rem', marginBottom: '1rem', color: 'var(--primary-color)'}}>
          The Ultimate Pizza Experience
        </h1>
        <p style={{fontSize: '1.2rem', marginBottom: '2rem', color: 'var(--text-secondary)'}}>
          Craft your perfect pizza from our premium selection of bases, fresh vegetables, exotic meats, and artisanal cheeses.
        </p>
        <Link to="/customizer" className="btn-primary" style={{fontSize: '1.2rem', padding: '1rem 2.5rem', display: 'inline-block'}}>
          Build Your Pizza Now
        </Link>
      </div>

      <div style={{display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '4rem', flexWrap: 'wrap'}}>
        <div className="glassmorphism" style={{padding: '2rem', width: '300px'}}>
           <h3 style={{color: 'var(--primary-color)', marginBottom: '1rem'}}>Fresh Ingredients</h3>
           <p>We source only the freshest organic ingredients for our pizzas.</p>
        </div>
        <div className="glassmorphism" style={{padding: '2rem', width: '300px'}}>
           <h3 style={{color: 'var(--primary-color)', marginBottom: '1rem'}}>Fast Delivery</h3>
           <p>Hot and delicious pizza delivered straight to your door in 30 minutes.</p>
        </div>
        <div className="glassmorphism" style={{padding: '2rem', width: '300px'}}>
           <h3 style={{color: 'var(--primary-color)', marginBottom: '1rem'}}>Secure Checkouts</h3>
           <p>Seamless and secure payment processing powered by Razorpay.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
