import React, { useState } from "react";
import Header from "./components/header";
import Home from "./pages/Home";
import CartPop from "./components/cartpop";
import { CartProvider } from "./context/cartContext";
import "./styles.css";

function App() {
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <CartProvider>
      <div className="App">
        <Header setSearch={setSearch} setCartOpen={setCartOpen} />
        <Home search={search} />
        {cartOpen && <CartPop setCartOpen={setCartOpen} />}
      </div>
    </CartProvider>
  );
}

export default App;