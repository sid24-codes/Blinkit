import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { RiArrowLeftLongLine, RiCloseLine, RiCheckFill } from "@remixicon/react";
import applogo from "../assets/blinkitAssets/app_logo.svg";
import { useStore } from "../context/StoreContext";

const LoginPage = ({ setShowpopup }) => {
  const navigate = useNavigate();
  const { setShowLogin } = useStore();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleClose = () => {
    if (setShowpopup) {
      setShowpopup(false);
    } else if (setShowLogin) {
      setShowLogin(false);
    } else {
      navigate(-1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (phoneNumber.trim().length >= 10) {
      setIsSubmitted(true);
      setTimeout(() => {
        handleClose();
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fade-in">
      <div className="relative bg-white w-full max-w-md rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-100 overflow-hidden">
        {/* Close / Back Button */}
        <button
          onClick={handleClose}
          className="absolute top-5 left-5 p-2 rounded-full hover:bg-gray-100 transition cursor-pointer text-gray-600"
          aria-label="Close login modal"
        >
          <RiArrowLeftLongLine size={22} />
        </button>

        {/* App Logo */}
        <div className="flex justify-center mt-2 mb-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-400 p-2 shadow-sm flex items-center justify-center">
            <img
              className="w-12 h-12 object-contain"
              src={applogo}
              alt="Blinkit App Logo"
            />
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-black text-gray-900 tracking-tight">
            India's last minute app
          </h2>
          <p className="text-sm text-gray-500 font-medium mt-1">
            Log in or Sign up
          </p>
        </div>

        {isSubmitted ? (
          <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-2xl text-center my-4 flex items-center justify-center gap-2">
            <RiCheckFill size={24} className="text-green-600" />
            <span className="font-bold">Logged in successfully!</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <div className="relative flex items-center rounded-xl bg-gray-100 border border-gray-200 focus-within:border-green-500 focus-within:bg-white transition px-4 py-3">
                <span className="text-sm font-bold text-gray-600 mr-2 border-r border-gray-300 pr-2">
                  +91
                </span>
                <input
                  className="w-full bg-transparent outline-none text-base font-medium text-gray-900 placeholder-gray-400"
                  type="tel"
                  maxLength={10}
                  required
                  placeholder="Enter mobile number"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={phoneNumber.length < 10}
              className="w-full bg-amber-400 hover:bg-green-600 hover:text-white disabled:opacity-50 text-gray-900 font-extrabold py-3.5 rounded-xl transition shadow-md cursor-pointer text-base"
            >
              Continue
            </button>
          </form>
        )}

        {/* Terms footer */}
        <p className="text-[11px] text-gray-400 text-center mt-6 leading-normal">
          By continuing, you agree to our{" "}
          <span className="underline cursor-pointer">Terms of service</span> &{" "}
          <span className="underline cursor-pointer">Privacy policy</span>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
