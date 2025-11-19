import React from "react";
import { product } from "../data/products";
import ProductCard from "../components/productCard";

export default function Home({ search }) {
  const filteredProducts = product.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="products">
      {filteredProducts.map((p) => (
        <ProductCard key={p.id} prodct={p} />
      ))}
      {filteredProducts.length === 0 && (
        <div style={{ 
          gridColumn: '1 / -1', 
          textAlign: 'center', 
          padding: '60px 20px',
          color: '#999'
        }}>
          <h2 style={{ fontSize: '24px', marginBottom: '10px' }}>
            No Products Found
          </h2>
          <p>Try searching for something else</p>
        </div>
      )}
    </div>
  );
}