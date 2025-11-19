import React from "react";
import { useCart } from "../context/cartContext.jsx";

export default function Header({ setSearch, setCartOpen }) {
  const { cart } = useCart();
  
  return (
    <header className="header">
      <h1 className="logo">🛍️ Shop</h1>
      <input 
        type="text" 
        className="search" 
        placeholder="Search products..." 
        onChange={(e) => setSearch(e.target.value)}                
      />
      <div className="cartIcon" onClick={() => setCartOpen(true)}>
        <span className="cartEmoji">🛒</span>
        {cart.length > 0 && (
          <span className="cartBadge">{cart.length}</span>
        )}
      </div>
    </header>
  );
}