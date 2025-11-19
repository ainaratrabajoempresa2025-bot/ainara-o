import React from 'react';
import { useShop } from '../context/ShopContext';
import { Trash2, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart } = useShop();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 5.00;
  const total = subtotal + shipping;

  if (cart.length === 0) {
      return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
              <div className="text-6xl">🛒</div>
              <h2 className="text-2xl font-bold text-gray-800">Tu carrito está vacío</h2>
              <p className="text-gray-500">¡Es hora de llenarlo de sueños kawaii!</p>
              <Link to="/shop" className="bg-pink-500 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:bg-pink-600 transition">
                  Empezar a Comprar
              </Link>
          </div>
      )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-extrabold text-gray-800 mb-6">Mi Carrito ({cart.length})</h1>
      
      <div className="space-y-4 mb-8">
          {cart.map(item => (
              <div key={item.cartId} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex gap-4 items-center">
                  <div className="w-20 h-20 rounded-xl bg-gray-50 flex items-center justify-center text-4xl border border-gray-100">
                      {!item.image.startsWith('http') ? item.image : <img src={item.image} className="w-full h-full object-cover rounded-xl" alt={item.name} />}
                  </div>
                  <div className="flex-1">
                      <h3 className="font-bold text-gray-800">{item.name}</h3>
                      <p className="text-pink-500 font-bold">${item.price.toFixed(2)}</p>
                      {item.customization && (
                          <div className="text-xs text-gray-500 mt-1 bg-gray-50 p-1 rounded inline-block">
                              Personalizado: {item.customization.text} ({item.customization.color})
                          </div>
                      )}
                  </div>
                  <button onClick={() => removeFromCart(item.cartId)} className="text-gray-400 hover:text-red-500 self-center p-2">
                      <Trash2 className="w-5 h-5" />
                  </button>
              </div>
          ))}
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-lg border border-pink-100">
          <div className="flex justify-between mb-2 text-gray-600">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-4 text-gray-600">
              <span>Envío</span>
              <span>${shipping.toFixed(2)}</span>
          </div>
          <div className="border-t border-dashed border-gray-200 my-4"></div>
          <div className="flex justify-between mb-6 text-xl font-extrabold text-gray-900">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
          </div>
          
          <button className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold text-lg shadow-xl hover:bg-gray-800 transition transform active:scale-95">
              Pagar Ahora
          </button>
      </div>
    </div>
  );
};

export default Cart;