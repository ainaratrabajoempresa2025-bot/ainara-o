import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Category, Product } from '../types';
import { PlusCircle, Trash, Edit } from 'lucide-react';

const Admin = () => {
  const { isAdmin, products, addJob } = useShop();
  const [activeTab, setActiveTab] = useState<'products' | 'workshops'>('products');
  
  // Form State
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newCat, setNewCat] = useState<Category>(Category.MUGS);

  if (!isAdmin) return <div className="text-center p-10 font-bold text-red-500">Acceso Denegado</div>;

  const handleAddProduct = (e: React.FormEvent) => {
      e.preventDefault();
      const p: Product = {
          id: Date.now().toString(),
          name: newName,
          price: parseFloat(newPrice),
          category: newCat,
          description: 'Nuevo artículo',
          image: `https://picsum.photos/seed/${Date.now()}/400/400`,
          customizable: false
      };
      addJob(p);
      setNewName('');
      setNewPrice('');
      alert("¡Producto Añadido!");
  }

  return (
    <div className="space-y-6">
       <h1 className="text-3xl font-extrabold text-gray-800">Panel de Admin 🔧</h1>
       
       {/* Stats */}
       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
           <div className="bg-white p-4 rounded-2xl shadow-sm">
               <div className="text-gray-500 text-xs font-bold uppercase">Ventas Totales</div>
               <div className="text-2xl font-bold text-green-500">$1,240</div>
           </div>
           <div className="bg-white p-4 rounded-2xl shadow-sm">
               <div className="text-gray-500 text-xs font-bold uppercase">Pedidos</div>
               <div className="text-2xl font-bold text-blue-500">12</div>
           </div>
           <div className="bg-white p-4 rounded-2xl shadow-sm">
               <div className="text-gray-500 text-xs font-bold uppercase">Productos</div>
               <div className="text-2xl font-bold text-purple-500">{products.length}</div>
           </div>
       </div>

       {/* Add Product Form */}
       <div className="bg-white p-6 rounded-3xl shadow-md border border-gray-100">
           <h2 className="font-bold text-lg mb-4">Añadir Nuevo Producto</h2>
           <form onSubmit={handleAddProduct} className="grid md:grid-cols-4 gap-4">
               <input 
                 className="p-3 border border-gray-200 rounded-xl" 
                 placeholder="Nombre del Producto" 
                 value={newName}
                 onChange={e => setNewName(e.target.value)}
                 required
               />
               <input 
                 className="p-3 border border-gray-200 rounded-xl" 
                 placeholder="Precio" 
                 type="number"
                 value={newPrice}
                 onChange={e => setNewPrice(e.target.value)}
                 required
               />
               <select 
                className="p-3 border border-gray-200 rounded-xl"
                value={newCat}
                onChange={e => setNewCat(e.target.value as Category)}
               >
                   {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
               </select>
               <button type="submit" className="bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 flex items-center justify-center gap-2">
                   <PlusCircle className="w-5 h-5" /> Añadir
               </button>
           </form>
       </div>

       {/* List */}
       <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
           <table className="w-full text-left">
               <thead className="bg-gray-50">
                   <tr>
                       <th className="p-4 text-xs font-bold text-gray-500 uppercase">Producto</th>
                       <th className="p-4 text-xs font-bold text-gray-500 uppercase">Categoría</th>
                       <th className="p-4 text-xs font-bold text-gray-500 uppercase">Precio</th>
                       <th className="p-4 text-xs font-bold text-gray-500 uppercase">Acción</th>
                   </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                   {products.map(p => (
                       <tr key={p.id}>
                           <td className="p-4 font-medium">{p.name}</td>
                           <td className="p-4 text-gray-500 text-sm">{p.category}</td>
                           <td className="p-4 font-bold">${p.price}</td>
                           <td className="p-4">
                               <button className="text-gray-400 hover:text-blue-500 mr-2"><Edit className="w-4 h-4" /></button>
                               <button className="text-gray-400 hover:text-red-500"><Trash className="w-4 h-4" /></button>
                           </td>
                       </tr>
                   ))}
               </tbody>
           </table>
       </div>
    </div>
  );
};

export default Admin;