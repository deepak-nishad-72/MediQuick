import React, { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (medicine) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === medicine.id);
      if (existing) {
        toast.success(`${medicine.name} quantity updated!`);
        return prev.map((item) =>
          item.id === medicine.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      toast.success(`${medicine.name} added to cart!`);
      return [
        ...prev,
        {
          id: medicine.id,
          name: medicine.name,
          company: medicine.company,
          mg: medicine.mg || medicine.subCategory || "",
          price: medicine.price,
          quantity: 1,
          image: medicine.image,
          rxRequired: medicine.rx || false,
        },
      ];
    });
  };

  const removeFromCart = (id, name) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    if (name) toast.success(`${name} removed from cart`);
  };

  const updateQuantity = (id, delta) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    toast.success("Cart cleared");
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartCount }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
