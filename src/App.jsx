import React, { use, useEffect } from "react";
import Header from "./components/Header";
import Cart from "./components/Cart/Cart";
import { loadProducts } from "./components/Products/products";

window.addToCart = (product) => {};

const App = () => {
  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <>
      <Header />
      <main className="app">
        <section className="products-section">
          <h2>Products</h2>
          <div id="products-container" className="products-grid"></div>
        </section>
        <section className="cart-section">
          <h2>Cart</h2>
          <div className="cart-container">
            <Cart />
          </div>
        </section>
      </main>
    </>
  );
};

export default App;
