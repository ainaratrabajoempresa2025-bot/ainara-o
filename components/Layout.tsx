import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, PenTool, Calendar, User, ShoppingCart, Menu, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { cart } = useShop();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path 
    ? 'text-kuma-brown bg-kuma-sage/30 rotate-[-2deg]' 
    : 'text-gray-500 hover:text-kuma-brown hover:rotate-[2deg]';

  return (
    <div className="min-h-screen flex flex-col selection:bg-kuma-peach selection:text-kuma-brown">
      {/* Header estilo Washi Tape */}
      <header className="sticky top-0 z-50 bg-kuma-cream/95 backdrop-blur-md border-b-2 border-dashed border-kuma-brown/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            
            {/* Logo con tu osito */}
            <Link to="/" className="group flex items-center gap-3" onClick={() => window.location.hash = '#/'}>
              <div className="relative">
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-4 bg-kuma-peach/50 rotate-[-5deg] z-10"></div>
                  <div className="w-14 h-14 bg-white border-2 border-kuma-brown rounded-xl flex items-center justify-center text-3xl shadow-[4px_4px_0px_0px_rgba(93,64,55,0.2)] transform group-hover:-translate-y-1 transition duration-300">
                    🐻
                  </div>
              </div>
              <div className="flex flex-col">
                  <h1 className="text-3xl font-bold text-kuma-brown font-hand tracking-wide group-hover:text-kuma-peach transition-colors">
                    Kuma<span className="text-kuma-sage">Dreams</span>
                  </h1>
                  <span className="text-xs font-sans font-bold text-gray-400 tracking-widest uppercase">Handmade & Co.</span>
              </div>
            </Link>

            {/* Desktop Nav (Estilo pegatinas) */}
            <nav className="hidden md:flex items-center gap-4">
              {[
                  { path: '/', label: 'Inicio' },
                  { path: '/shop', label: 'Tienda' },
                  { path: '/custom', label: 'Crear' },
                  { path: '/workshops', label: 'Talleres' }
              ].map(link => (
                  <Link 
                    key={link.path}
                    to={link.path} 
                    className={`px-6 py-2 rounded-lg font-hand font-bold text-xl transition-all duration-300 ${isActive(link.path)}`}
                  >
                    {link.label}
                  </Link>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-3">
              <Link to="/profile" className="hidden md:flex p-3 hover:bg-kuma-sage/20 rounded-full text-kuma-brown transition">
                 <User className="w-6 h-6" strokeWidth={2} />
              </Link>
              
              <Link to="/cart" className="relative group">
                 <div className="p-3 bg-kuma-brown text-white rounded-full shadow-[3px_3px_0px_0px_rgba(0,0,0,0.1)] group-hover:translate-y-1 group-hover:shadow-none transition-all">
                    <ShoppingCart className="w-5 h-5" />
                 </div>
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-kuma-peach text-kuma-brown text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center border-2 border-white animate-bounce">
                    {cart.length}
                  </span>
                )}
              </Link>
              
              <div className="md:hidden">
                 <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-kuma-brown">
                    {isMobileMenuOpen ? <X /> : <Menu />}
                 </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
            <div className="md:hidden bg-kuma-cream border-t-2 border-dashed border-kuma-brown/20 p-6 space-y-4 shadow-xl font-hand text-2xl">
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="block text-kuma-brown hover:text-kuma-peach">Inicio</Link>
                <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)} className="block text-kuma-brown hover:text-kuma-peach">Tienda</Link>
                <Link to="/custom" onClick={() => setIsMobileMenuOpen(false)} className="block text-kuma-brown hover:text-kuma-peach">Personalizar</Link>
                <Link to="/workshops" onClick={() => setIsMobileMenuOpen(false)} className="block text-kuma-brown hover:text-kuma-peach">Talleres</Link>
                <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="block text-kuma-brown hover:text-kuma-peach">Mi Cuenta</Link>
            </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8 pb-28 md:pb-16">
        {children}
      </main>

      {/* Mobile Bottom Bar */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 bg-white/90 backdrop-blur-xl border-2 border-kuma-brown/10 rounded-3xl p-2 flex justify-between items-center z-50 shadow-xl">
        <Link to="/" className={`p-3 rounded-2xl ${location.pathname === '/' ? 'bg-kuma-sage/30 text-kuma-brown' : 'text-gray-400'}`}>
          <Home className="w-6 h-6" />
        </Link>
        <Link to="/shop" className={`p-3 rounded-2xl ${location.pathname === '/shop' ? 'bg-kuma-sage/30 text-kuma-brown' : 'text-gray-400'}`}>
          <ShoppingBag className="w-6 h-6" />
        </Link>
        <Link to="/custom" className="flex items-center justify-center -mt-12">
          <div className="w-14 h-14 bg-kuma-brown text-white rounded-full flex items-center justify-center shadow-lg border-4 border-kuma-cream">
             <PenTool className="w-6 h-6" />
          </div>
        </Link>
        <Link to="/workshops" className={`p-3 rounded-2xl ${location.pathname === '/workshops' ? 'bg-kuma-sage/30 text-kuma-brown' : 'text-gray-400'}`}>
          <Calendar className="w-6 h-6" />
        </Link>
        <Link to="/profile" className={`p-3 rounded-2xl ${location.pathname === '/profile' ? 'bg-kuma-sage/30 text-kuma-brown' : 'text-gray-400'}`}>
          <User className="w-6 h-6" />
        </Link>
      </div>
    </div>
  );
};

export default Layout;