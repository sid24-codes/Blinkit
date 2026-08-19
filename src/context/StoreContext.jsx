import React, { createContext, useContext, useState } from "react";
import { allProducts } from "../assets/blinkitAssets/assets";

export const StoreContext = createContext(null);

export const StoreContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState({});
  const [showLogin, setShowLogin] = useState(false);
  const [showCartDrawer, setShowCartDrawer] = useState(false);

  // Add item to cart
  const addToCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  // Remove single quantity of item or delete if 1
  const removeFromCart = (itemId) => {
    setCartItems((prev) => {
      const updated = { ...prev };
      if (updated[itemId] > 1) {
        updated[itemId] -= 1;
      } else {
        delete updated[itemId];
      }
      return updated;
    });
  };

  // Get count for specific item
  const getItemQuantity = (itemId) => {
    return cartItems[itemId] || 0;
  };

  // Calculate total items count in cart
  const getTotalCartCount = () => {
    return Object.values(cartItems).reduce((total, count) => total + count, 0);
  };

  // Calculate total monetary value of items in cart
  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        const itemInfo = allProducts.find((product) => product.id === item);
        if (itemInfo) {
          totalAmount += itemInfo.price * cartItems[item];
        }
      }
    }
    return totalAmount;
  };

  // Clear all items in cart
  const clearCart = () => {
    setCartItems({});
  };

  const contextValue = {
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getItemQuantity,
    getTotalCartCount,
    getTotalCartAmount,
    clearCart,
    allProducts,
    showLogin,
    setShowLogin,
    showCartDrawer,
    setShowCartDrawer,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
};

// Custom Hook for using StoreContext
export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreContextProvider");
  }
  return context;
};

export default StoreContextProvider;
