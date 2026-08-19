import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './App.css';

function ProductList() {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        {
          name: "Snake Plant",
          image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg",
          description: "Produces oxygen at night, improving air quality for better sleep.",
          cost: "$15"
        },
        {
          name: "Spider Plant",
          image: "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg",
          description: "Filters formaldehyde and xylene from indoor air efficiently.",
          cost: "$12"
        },
        {
          name: "Peace Lily",
          image: "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lily-4269365_1280.jpg",
          description: "Removes mold spores and toxins while producing beautiful white blooms.",
          cost: "$18"
        }
      ]
    },
    {
      category: "Aromatic Fragrant Plants",
      plants: [
        {
          name: "Lavender",
          image: "https://cdn.pixabay.com/photo/2020/05/17/04/22/lavender-5179952_1280.jpg",
          description: "Calming aroma that reduces stress, anxiety, and improves sleep.",
          cost: "$20"
        },
        {
          name: "Jasmine",
          image: "https://images.unsplash.com/photo-1592729808999-667717467610?auto=format&fit=crop&w=600&q=80",
          description: "Sweet fragrance that creates a relaxing atmosphere.",
          cost: "$22"
        },
        {
          name: "Rosemary",
          image: "https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg",
          description: "Invigorating scent that enhances memory and focus.",
          cost: "$14"
        }
      ]
    },
    {
      category: "Medicinal Plants",
      plants: [
        {
          name: "Aloe Vera",
          image: "https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg",
          description: "Soothes burns, skin irritations, and acts as a natural moisturizer.",
          cost: "$10"
        },
        {
          name: "Echinacea",
          image: "https://cdn.pixabay.com/photo/2014/12/04/14/46/echinacea-556605_1280.jpg",
          description: "Boosts immune health and protects against seasonal colds.",
          cost: "$16"
        }
      ]
    },
    {
      category: "Low Maintenance Plants",
      plants: [
        {
          name: "ZZ Plant",
          image: "https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg",
          description: "Thrives in low light conditions and requires minimal watering.",
          cost: "$25"
        },
        {
          name: "Pothos",
          image: "https://cdn.pixabay.com/photo/2018/11/15/10/32/pothos-3816915_1280.jpg",
          description: "Fast growing vine plant that adapts to any environment.",
          cost: "$13"
        }
      ]
    }
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prevState) => ({
      ...prevState,
      [plant.name]: true,
    }));
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleContinueShopping = () => {
    setShowCart(false);
  };

  return (
    <div>
      <nav className="navbar">
        <div className="nav-brand" onClick={handlePlantsClick}>
          <span>🌱</span>
          <h2>Paradise Nursery</h2>
        </div>
        <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
          <a href="#" onClick={handlePlantsClick} style={{ color: 'white', textDecoration: 'none', fontWeight: '600' }}>
            Plants Catalog
          </a>
          <button className="nav-cart-btn" onClick={handleCartClick}>
            🛒
            {totalQuantity > 0 && <span className="cart-badge">{totalQuantity}</span>}
          </button>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-grid-container">
          {plantsArray.map((categoryObj, index) => (
            <div key={index}>
              <h2 className="category-title">{categoryObj.category}</h2>
              <div className="product-grid">
                {categoryObj.plants.map((plant, pIndex) => {
                  const isAdded = addedToCart[plant.name] || cartItems.some(item => item.name === plant.name);
                  return (
                    <div className="product-card" key={pIndex}>
                      <img src={plant.image} alt={plant.name} className="product-image" />
                      <div className="product-details">
                        <h3 className="product-name">{plant.name}</h3>
                        <p className="product-price">{plant.cost}</p>
                        <p className="product-description">{plant.description}</p>
                        <button
                          className={`add-to-cart-btn ${isAdded ? 'disabled' : ''}`}
                          onClick={() => handleAddToCart(plant)}
                          disabled={isAdded}
                        >
                          {isAdded ? 'Added to Cart' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
