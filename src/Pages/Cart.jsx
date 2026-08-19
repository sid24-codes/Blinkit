import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  RiArrowLeftLongLine,
  RiArrowRightSLine,
  RiShoppingCartLine,
  RiEBike2Line,
  RiBook2Fill,
  RiShoppingBag4Fill,
  RiAddFill,
  RiSubtractLine,
  RiDeleteBinLine,
  RiCheckDoubleLine,
  RiShoppingBasketLine,
  RiMapPinLine,
  RiCloseLine,
  RiPercentLine,
} from "@remixicon/react";
import { useStore } from "../context/StoreContext";
import { time5 } from "../assets/blinkitAssets/assets";

const Cart = ({ setCart }) => {
  const navigate = useNavigate();
  const {
    cartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    getTotalCartCount,
    clearCart,
    allProducts,
    setShowCartDrawer,
  } = useStore();

  const [orderSuccess, setOrderSuccess] = useState(false);

  const totalAmount = getTotalCartAmount();
  const totalCount = getTotalCartCount();
  
  // Free delivery threshold: ₹199
  const freeDeliveryThreshold = 199;
  const amountNeededForFreeDelivery = Math.max(0, freeDeliveryThreshold - totalAmount);
  const deliveryCharge = totalAmount === 0 ? 0 : totalAmount >= freeDeliveryThreshold ? 0 : 25;
  const handlingCharge = totalAmount === 0 ? 0 : 2;
  const grandTotal = totalAmount + deliveryCharge + handlingCharge;

  // Filter products present in cart
  const cartList = allProducts.filter((item) => (cartItems[item.id] || 0) > 0);

  const handleClose = () => {
    if (setCart) {
      setCart(false);
    } else if (setShowCartDrawer) {
      setShowCartDrawer(false);
    } else {
      navigate("/");
    }
  };

  const handleCheckout = () => {
    setOrderSuccess(true);
    setTimeout(() => {
      clearCart();
      setOrderSuccess(false);
      handleClose();
    }, 2500);
  };

  // Clock icon asset fallback
  const clockIcon = Array.isArray(time5) ? time5[0] : time5;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs font-sans animate-fade-in">
      {/* Backdrop overlay */}
      <div className="flex-1 hidden sm:block" onClick={handleClose} />

      {/* Blinkit Side-Drawer Container */}
      <div className="w-full sm:w-105 bg-[#f4f6fc] h-full flex flex-col shadow-2xl relative overflow-hidden">
        {/* Top Header Bar */}
        <div className="bg-white px-4 py-3.5 flex items-center justify-between border-b border-gray-100 shadow-2xs shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={handleClose}
              className="p-1.5 hover:bg-gray-100 rounded-full transition cursor-pointer text-gray-700"
              aria-label="Close cart"
            >
              <RiArrowLeftLongLine size={20} />
            </button>
            <h1 className="text-base font-extrabold text-gray-900 flex items-center gap-1.5">
              <span>My Cart</span>
              {totalCount > 0 && (
                <span className="text-xs bg-green-100 text-[#0c831f] font-bold px-2 py-0.5 rounded-full">
                  {totalCount} {totalCount === 1 ? "item" : "items"}
                </span>
              )}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            {totalCount > 0 && (
              <button
                onClick={clearCart}
                className="text-xs font-bold text-red-500 hover:text-red-700 flex items-center gap-1 cursor-pointer transition px-2.5 py-1 rounded-lg hover:bg-red-50"
              >
                <RiDeleteBinLine size={14} />
                Clear
              </button>
            )}
            <button
              onClick={handleClose}
              className="p-1 text-gray-400 hover:text-gray-700 transition cursor-pointer"
            >
              <RiCloseLine size={22} />
            </button>
          </div>
        </div>

        {/* Scrollable Cart Content Area */}
        <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5">
          {/* Order Success Toast Notice */}
          {orderSuccess && (
            <div className="bg-[#0c831f] text-white p-4 rounded-2xl shadow-lg flex items-center gap-3 animate-bounce">
              <RiCheckDoubleLine size={28} />
              <div>
                <h3 className="font-extrabold text-base">Order Placed Successfully!</h3>
                <p className="text-xs text-green-100">
                  Your fresh groceries will arrive in 8 minutes.
                </p>
              </div>
            </div>
          )}

          {totalCount === 0 ? (
            /* Empty Cart View */
            <div className="bg-white rounded-3xl p-8 text-center shadow-2xs flex flex-col items-center justify-center my-6 border border-gray-100">
              <div className="w-20 h-20 bg-green-50 text-[#0c831f] rounded-full flex items-center justify-center mb-4">
                <RiShoppingBasketLine size={40} />
              </div>
              <h2 className="text-xl font-extrabold text-gray-900 mb-1">
                Your cart is empty
              </h2>
              <p className="text-xs text-gray-500 max-w-xs mx-auto mb-6 leading-relaxed">
                Explore thousands of items, fresh veggies, milk, snacks & drinks to add to your cart!
              </p>
              <button
                onClick={handleClose}
                className="bg-[#0c831f] hover:bg-green-700 text-white font-extrabold px-6 py-3 rounded-xl transition shadow-md cursor-pointer text-sm"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <>
              {/* Delivery ETA Card */}
              <div className="bg-white rounded-2xl p-3.5 shadow-2xs border border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-green-50 p-1.5 flex items-center justify-center shrink-0 border border-green-100">
                    <img
                      src={clockIcon}
                      alt="15 min delivery"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-gray-900 leading-tight">
                      Delivery in 8 Minutes
                    </h3>
                    <p className="text-xs text-gray-400 font-medium">
                      Shipment of {totalCount} {totalCount === 1 ? "item" : "items"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Free Delivery Unlock Progress Bar */}
              <div className="bg-white rounded-2xl p-3 shadow-2xs border border-gray-100">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                    <RiPercentLine size={14} />
                  </div>
                  <p className="text-xs font-bold text-gray-800">
                    {amountNeededForFreeDelivery > 0
                      ? `Add ₹${amountNeededForFreeDelivery} more to get FREE delivery!`
                      : "Yay! You've unlocked FREE delivery 🎉"}
                  </p>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-[#0c831f] h-full transition-all duration-500 rounded-full"
                    style={{
                      width: `${Math.min(100, (totalAmount / freeDeliveryThreshold) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              {/* Cart Items List */}
              <div className="bg-white rounded-2xl p-3.5 shadow-2xs border border-gray-100 divide-y divide-gray-100">
                <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-2">
                  Items Added
                </h3>
                {cartList.map((product) => {
                  const qty = cartItems[product.id];
                  const itemSubtotal = product.price * qty;

                  return (
                    <div
                      key={product.id}
                      className="py-3 flex items-center justify-between gap-3 first:pt-1"
                    >
                      {/* Thumbnail & Title */}
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 object-contain rounded-xl border border-gray-100 bg-gray-50 p-1 shrink-0"
                        />
                        <div className="min-w-0">
                          <h4 className="text-xs sm:text-sm font-bold text-gray-800 truncate leading-snug">
                            {product.name}
                          </h4>
                          <p className="text-[11px] text-gray-400 font-medium">
                            {product.quantity}
                          </p>
                          <p className="text-xs font-extrabold text-gray-900 mt-0.5">
                            ₹{product.price}
                          </p>
                        </div>
                      </div>

                      {/* Green Stepper Controls */}
                      <div className="flex items-center gap-2 bg-[#0c831f] text-white rounded-lg px-2.5 py-1 shadow-2xs shrink-0">
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="hover:opacity-80 transition cursor-pointer text-white"
                          aria-label="Decrease quantity"
                        >
                          <RiSubtractLine size={14} />
                        </button>
                        <span className="font-black text-xs min-w-3.5 text-center text-white">
                          {qty}
                        </span>
                        <button
                          onClick={() => addToCart(product.id)}
                          className="hover:opacity-80 transition cursor-pointer text-white"
                          aria-label="Increase quantity"
                        >
                          <RiAddFill size={14} />
                        </button>
                      </div>

                      {/* Item Total */}
                      <div className="text-right min-w-12.5 shrink-0">
                        <p className="font-extrabold text-sm text-gray-900">
                          ₹{itemSubtotal}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bill Details Section */}
              <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
                <h3 className="text-sm font-extrabold text-gray-900 mb-3 pb-2 border-b border-gray-100">
                  Bill Details
                </h3>
                <div className="space-y-2.5 text-xs text-gray-600">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <RiBook2Fill size={14} className="text-gray-400" />
                      <span>Items total</span>
                    </div>
                    <span className="font-bold text-gray-900">₹{totalAmount}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <RiEBike2Line size={14} className="text-gray-400" />
                      <span>Delivery charge</span>
                    </div>
                    <span>
                      {deliveryCharge === 0 ? (
                        <span className="text-[#0c831f] font-extrabold">FREE</span>
                      ) : (
                        <span className="font-bold text-gray-900">₹{deliveryCharge}</span>
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <RiShoppingBag4Fill size={14} className="text-gray-400" />
                      <span>Handling fee</span>
                    </div>
                    <span className="font-bold text-gray-900">₹{handlingCharge}</span>
                  </div>

                  <div className="border-t border-gray-200 pt-2.5 mt-2 flex justify-between items-center text-sm font-black text-gray-900">
                    <span>Grand Total</span>
                    <span className="text-[#0c831f] text-base">₹{grandTotal}</span>
                  </div>
                </div>
              </div>

              {/* Cancellation Policy Card */}
              <div className="bg-white rounded-2xl p-3.5 shadow-2xs border border-gray-100 text-[11px] text-gray-500">
                <h4 className="font-bold text-gray-800 mb-1">
                  Cancellation Policy
                </h4>
                <p className="leading-relaxed">
                  Orders cannot be cancelled once packed for delivery. In case of unexpected delays, a full refund will be provided.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Sticky Bottom Bar (Checkout / Address Bar) */}
        {totalCount > 0 && (
          <div className="bg-white p-3.5 border-t border-gray-200 shadow-xl shrink-0 space-y-2">
            {/* Address snippet */}
            <div className="flex items-center justify-between text-xs text-gray-600 px-1">
              <div className="flex items-center gap-1.5 truncate">
                <RiMapPinLine size={16} className="text-[#0c831f] shrink-0" />
                <span className="truncate font-medium">Delivering to Home • Pune</span>
              </div>
              <button className="text-[#0c831f] font-bold shrink-0 hover:underline cursor-pointer">
                Change
              </button>
            </div>

            {/* Main Checkout Button */}
            <button
              onClick={handleCheckout}
              disabled={orderSuccess}
              className="w-full bg-[#0c831f] hover:bg-[#096a18] text-white font-extrabold py-3 px-4 rounded-xl transition shadow-md flex items-center justify-between cursor-pointer disabled:opacity-50"
            >
              <div className="text-left leading-tight">
                <p className="text-base font-black">₹{grandTotal}</p>
                <p className="text-[10px] text-green-100 font-medium tracking-wide uppercase">
                  TOTAL • INCL. TAXES
                </p>
              </div>

              <div className="flex items-center gap-1 text-sm font-black">
                <span>Proceed to Pay</span>
                <RiArrowRightSLine size={20} />
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
