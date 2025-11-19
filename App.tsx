import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import { ShopProvider } from './context/ShopContext';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import Customizer from './pages/Customizer';
import Workshops from './pages/Workshops';
import Cart from './pages/Cart';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
import Contact from './pages/Contact';

const App = () => {
  return (
    <ShopProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/custom" element={<Customizer />} />
            <Route path="/workshops" element={<Workshops />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          
          {/* Floating Contact Button (Desktop only) */}
          <a href="#/contact" className="hidden md:flex fixed bottom-8 right-8 bg-pink-500 text-white p-4 rounded-full shadow-xl hover:scale-110 transition z-50 items-center gap-2 font-bold">
             <span>🐻 Chat</span>
          </a>
        </Layout>
      </Router>
    </ShopProvider>
  );
};

export default App;