import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Settings, Package, Heart, LogOut, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { user, login, isAdmin, toggleAdmin } = useShop();
  const [nameInput, setNameInput] = useState('');

  if (!user) {
      return (
          <div className="max-w-md mx-auto bg-white p-8 rounded-3xl shadow-xl border border-pink-100 text-center space-y-6 mt-10">
              <div className="w-20 h-20 bg-pink-100 rounded-full mx-auto flex items-center justify-center text-4xl">👋</div>
              <h1 className="text-2xl font-bold text-gray-800">Bienvenido a KumaDreams</h1>
              <p className="text-gray-500">Inicia sesión para ver tus pedidos y favoritos.</p>
              
              <input 
                type="text" 
                placeholder="Tu nombre" 
                className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pink-300 outline-none"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
              />
              
              <button 
                onClick={() => nameInput && login(nameInput)}
                className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold shadow-lg hover:scale-105 transition"
              >
                  Entrar / Registrarse
              </button>
          </div>
      )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
        {/* Header Card */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-pink-50 flex items-center gap-4">
             <div className="w-16 h-16 bg-gradient-to-br from-pink-300 to-purple-300 rounded-full flex items-center justify-center text-2xl text-white font-bold">
                 {user.name.charAt(0)}
             </div>
             <div>
                 <h1 className="text-xl font-bold text-gray-800">{user.name}</h1>
                 <p className="text-gray-400 text-sm">{user.email}</p>
             </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer flex flex-col items-center gap-2 border border-gray-50">
                <Package className="w-8 h-8 text-blue-400" />
                <span className="font-bold text-gray-700">Mis Pedidos</span>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer flex flex-col items-center gap-2 border border-gray-50">
                <Heart className="w-8 h-8 text-pink-400" />
                <span className="font-bold text-gray-700">Deseos</span>
            </div>
             <div className="bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer flex flex-col items-center gap-2 border border-gray-50">
                <Settings className="w-8 h-8 text-gray-400" />
                <span className="font-bold text-gray-700">Ajustes</span>
            </div>
            <div onClick={() => window.location.reload()} className="bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer flex flex-col items-center gap-2 border border-gray-50">
                <LogOut className="w-8 h-8 text-red-400" />
                <span className="font-bold text-gray-700">Salir</span>
            </div>
        </div>

        {/* Admin Toggle (Secret Area) */}
        <div className="mt-8 pt-8 border-t border-gray-100">
            <div className="flex items-center justify-between bg-gray-50 p-4 rounded-xl">
                <div className="flex items-center gap-2">
                    <ShieldAlert className="text-gray-400 w-5 h-5" />
                    <span className="font-bold text-gray-600 text-sm">Acceso Admin</span>
                </div>
                <button 
                    onClick={toggleAdmin}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition ${isAdmin ? 'bg-red-500 text-white' : 'bg-gray-200 text-gray-500'}`}
                >
                    {isAdmin ? 'Desactivar' : 'Activar'}
                </button>
            </div>
            
            {isAdmin && (
                <div className="mt-4 grid gap-2">
                    <Link to="/admin" className="block text-center bg-gray-800 text-white p-3 rounded-xl font-bold">
                        Ir al Panel
                    </Link>
                </div>
            )}
        </div>
    </div>
  );
};

export default Profile;