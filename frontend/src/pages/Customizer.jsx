import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './customizer.css';

const Customizer = () => {
  const [ingredients, setIngredients] = useState([]);
  const [selected, setSelected] = useState({
    base: '',
    sauce: '',
    cheese: '',
    veggies: [],
    meats: []
  });
  const [totalPrice, setTotalPrice] = useState(0);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchIngredients = async () => {
      try {
        const { data } = await axios.get('/pizza/ingredients');
        setIngredients(data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to load ingredients', error);
        setLoading(false);
      }
    };
    fetchIngredients();
  }, []);

  useEffect(() => {
    let price = 0;
    const allSelected = [selected.base, selected.sauce, selected.cheese, ...selected.veggies, ...selected.meats];
    
    allSelected.forEach(id => {
      const item = ingredients.find(ing => ing._id === id);
      if (item) price += item.price;
    });
    
    setTotalPrice(price);
  }, [selected, ingredients]);

  const toggleSelection = (id, type, isMultiple) => {
    if (isMultiple) {
      const currentList = selected[type];
      if (currentList.includes(id)) {
        setSelected({ ...selected, [type]: currentList.filter(itemId => itemId !== id) });
      } else {
        setSelected({ ...selected, [type]: [...currentList, id] });
      }
    } else {
      setSelected({ ...selected, [type]: id });
    }
  };

  const aType = (type) => ingredients.filter(ing => ing.type === type);

  const handleAddToCart = () => {
    const currentCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const pizzaOrder = {
      id: Date.now(),
      selections: selected,
      price: totalPrice,
      details: ingredients.filter(ing => 
        [selected.base, selected.sauce, selected.cheese, ...selected.veggies, ...selected.meats].includes(ing._id)
      )
    };
    localStorage.setItem('cart', JSON.stringify([...currentCart, pizzaOrder]));
    navigate('/cart');
  };

  if (loading) return <div>Loading ingredients...</div>;

  const renderSection = (title, type, stateKey, isMultiple = false) => (
    <div className="customizer-section">
      <h3>{title}</h3>
      <div className="ingredient-grid">
        {aType(type).map((item) => {
          const isSelected = isMultiple ? selected[stateKey].includes(item._id) : selected[stateKey] === item._id;
          return (
            <div 
              key={item._id} 
              className={`ingredient-card ${isSelected ? 'selected' : ''}`}
              onClick={() => toggleSelection(item._id, stateKey, isMultiple)}
            >
              <h4>{item.name}</h4>
              <p>₹{item.price}</p>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="customizer-container p-4">
      <h2 className="title">Craft Your Pizza</h2>
      <div className="builder-layout">
        <div className="options-panel glassmorphism">
          {renderSection('1. Choose Base', 'base', 'base')}
          {renderSection('2. Choose Sauce', 'sauce', 'sauce')}
          {renderSection('3. Choose Cheese', 'cheese', 'cheese')}
          {renderSection('4. Add Veggies', 'veggie', 'veggies', true)}
          {renderSection('5. Add Meats', 'meat', 'meats', true)}
        </div>
        
        <div className="summary-panel glassmorphism">
          <h3>Order Summary</h3>
          <div className="price-display">
            <h2>Total: ₹{totalPrice}</h2>
          </div>
          <button 
            className="btn-primary" 
            disabled={!selected.base} 
            onClick={handleAddToCart}
            style={{width: '100%', marginTop: '20px'}}
          >
            {selected.base ? 'Add to Cart' : 'Select a base to continue'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Customizer;
