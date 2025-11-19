import React, { useState } from "react";
import { useCart } from "../context/cartContext.jsx";

export default function ProductCard({ prodct }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(prodct);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="card">
      <div className="imageContainer">
        <img src={prodct.image} alt={prodct.name} className="productImage" />
      </div>
      <div className="cardContent">
        <h3 className="productName">{prodct.name}</h3>
        <p className="productPrice">${prodct.price}</p>
        <button 
          className={`addToCartBtn ${added ? 'added' : ''}`}
          onClick={handleAddToCart}
          disabled={added}
        >
          {added ? '✓ Added!' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}