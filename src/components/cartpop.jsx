import React from "react";
import { useCart } from "../context/cartContext.jsx";

export default function CartPop({ setCartOpen }) {
  const { cart } = useCart();

  return (
    <div className="cartPop" onClick={() => setCartOpen(false)}>
      <div className="cartPopUp" onClick={(e) => e.stopPropagation()}>
        <h2>Your Cart</h2>

        {cart.length === 0 && <p>Cart is Empty</p>}

        {cart.map((item, idx) => (
          <div key={idx} className="cartItem">
            <img src={item.image} alt={item.name} />
            <div>
              <h4>{item.name}</h4>
              <p>${item.price}</p>
            </div>
          </div>
        ))}

        <button className="closeBtn" onClick={() => setCartOpen(false)}>
          Close
        </button>
      </div>
    </div>
  );
}
