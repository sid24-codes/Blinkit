import React, { useState } from "react";
import Header from "../component/Header";
import HeroSection from "../component/HeroSection";
import GridSection from "../component/GridSection";
import Content from "../component/Content";
import Footer from "../component/Footer";
import LoginPage from "./LoginPage";
import Cart from "./Cart";
import { useStore } from "../context/StoreContext";

import {
  grid1,
  grid2,
  dairyproduct,
  smokingProducts,
  snacksProducts,
  coldDrinksProducts,
} from "../assets/blinkitAssets/assets";

const Home = () => {
  const [showpopup, setShowpopup] = useState(false);
  const [cart, setCart] = useState(false);
  const { showLogin, showCartDrawer } = useStore();

  const isLoginVisible = showpopup || showLogin;
  const isCartVisible = cart || showCartDrawer;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900 overflow-x-hidden">
      {/* Login Popup Modal */}
      {isLoginVisible && (
        <LoginPage setShowpopup={setShowpopup} />
      )}

      {/* Cart Side Drawer / Overlay */}
      {isCartVisible && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white h-full overflow-y-auto shadow-2xl animate-slide-left">
            <Cart setCart={setCart} />
          </div>
        </div>
      )}

      {/* Main Header */}
      <Header setShowpopup={setShowpopup} setCart={setCart} />

      {/* Main Page Content */}
      <main className="flex-1">
        <HeroSection />

        <GridSection items1={grid1} items2={grid2} />

        <Content
          products1={dairyproduct}
          products2={smokingProducts}
          products3={snacksProducts}
          products4={coldDrinksProducts}
        />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;