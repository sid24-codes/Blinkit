import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Cart from "./Pages/Cart";
import LoginPage from "./Pages/LoginPage";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 selection:bg-green-100 selection:text-green-800">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}

export default App;