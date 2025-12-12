import React, { useEffect, useState } from "react";
import CartList from "./CartList";

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  window.addToCartFromVanilla = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => {
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item;
        });
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (id, delta) => {
    console.log(delta);
    const findProduct = cart.find((item) => item.id === id);
    if (findProduct.quantity === 1 && delta === -1) {
      removeFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart">
      <CartList
        items={cart}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />
      {cart.length === 0 ? (
        <p>Savat bo'sh</p>
      ) : (
        <div className="cart-total">
          <p>Umumiy summa: ${total.toFixed(2)}</p>
          <button className="checkout-btn">Buyurtma berish</button>
        </div>
      )}
    </div>
  );
};

export default Cart;
