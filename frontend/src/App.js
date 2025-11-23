import React, { useEffect, useState } from "react";
import { BrowserRouter } from "react-router-dom";
import Header from "./component/Header";
import Home from "./component/Home";
import "./App.css";
import Cart from "./component/Cart";
import About from "./component/About";
import { Routes, Route, useNavigate } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import axios from "axios";
import API_BASE_URL from "./config/api";
import toast from "react-hot-toast";

const AppContent = () => {
  const [cartAllProduct, setCartAllProduct] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Get user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Get userId from user or use default
  const userId = user?.id || "default";

  // Fetch cart on component mount and when user changes
  useEffect(() => {
    fetchCart();
  }, [userId]);

  const fetchCart = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/cart/${userId}`);
      setCartAllProduct(response.data);
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  const handleAddToCart = async (productId) => {
    try {
      await axios.post(`${API_BASE_URL}/cart/add`, {
        userId,
        productId
      });
      fetchCart(); // Refresh cart after adding
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  const handleLogin = (userData) => {
    setUser(userData);
    fetchCart(); // Refresh cart after login
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setCartAllProduct([]);
    toast.success("Logged out successfully!");
    navigate("/");
  };

  return (
    <>
      <Header 
        cartAllProduct={cartAllProduct} 
        user={user}
        onLogout={handleLogout}
      />
      <Routes>
        <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
        <Route
          path="/cart"
          element={<Cart cartAllProduct={cartAllProduct} setCartAllProduct={setCartAllProduct} userId={userId} />}
        />
       
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register />} />
        
      </Routes>
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;
