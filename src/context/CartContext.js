'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  // 1. Shuru me check karenge ke kya localStorage me pehle se data hai
  const [cartItems, setCartItems] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedCart = localStorage.getItem('cartItems');
      return savedCart ? JSON.parse(savedCart) : [];
    }
    return [];
  });

  // 2. JAB BHI cartItems change hongey, yeh automatic localStorage me save kar dega
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  // Add to Cart Function
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const exist = prevItems.find((item) => item.id === product.id);
      if (exist) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };
  const decreaseQuantity = (productId) => {
  setCartItems((prevItems) => {
    // 1. Pehle check karo ke product cart mein hai ya nahi
    const exist = prevItems.find((item) => item.id === productId);

    // 2. Agar quantity sirf 1 hai, toh '-' dabane par use cart se BILKUL REMOVE kar do
    if (exist.quantity === 1) {
      return prevItems.filter((item) => item.id !== productId);
    }

    // 3. Agar quantity 1 se zyada hai (jaise 2 ya 3), toh bas quantity ko -1 kar do
    return prevItems.map((item) =>
      item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
    );
  });
};
// product.id: Yeh us naye product ki ID hai jis par aapne abhi abhi "Add to Cart" ka button click kiya hai.

// item.id: Yeh un products ki ID hai jo pehle se aapki tokri (cart) ke andar line laga kar pade hue hain, jinhe computer ek-ek karke check kar raha hai.
  // Remove from Cart Function
  const removeFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

  // Clear Cart Function
  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, decreaseQuantity ,clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}