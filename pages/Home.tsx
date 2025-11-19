import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Heart, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const Home = () => {
  const { products } = useShop();
  const featuredProducts = products.slice(0, 2);

  return (
    <div className="space-y-20">
      {/* Hero Section - Scrapbook Style */}
      <section className="relative pt-8 pb-16">
         {/* Decoration SVG */}
         <div className="absolute top-0 right-10 w-20 h-20 text-kuma-peach opacity-50 animate-pulse">
             <svg viewBox="0 0 100 100" fill="currentColor"><path d="M50 0L61 35H98L68 57L79 91L50 70L21 91L32 57L2 35H39L50 0Z" /></svg>
         </div>

         <div className="grid md:grid-cols-2 gap-12 items-center">
             <div className="space-y-8 relative z-10">
                 <div className="inline-block bg-kuma-sage/30 px-4 py-2 rounded-full border-2 border-kuma-sage border-dashed transform -rotate-2">
                     <span className="font-hand font-bold text-xl text-kuma-brown">✨ Bienvenidos a mi estudio</span>
                 </div>
                 
                 <h1 className="text-6xl md:text-8xl font-bold text-kuma-brown font-hand leading-[0.8]">
                     Creaciones <br/>
                     <span className="text-kuma-peach underline decoration-wavy decoration-2">con valor</span> <br/>
                     especial.
                 </h1>
                 
                 <p className="text-xl text-gray-600 font-sans font-medium max-w-md border-l-4 border-kuma-peach pl-4">
                     Tazas, papelería y detallitos hechos a mano con mucho amor para alegrar tu día a día.
                 </p>
                 
                 <div className="flex gap-4 flex-wrap">
                     <Link to="/shop" className="bg-kuma-brown text-white px-8 py-4 rounded-xl font-hand font-bold text-2xl shadow-[4px_4px_0px_0px_#FFCCB0] hover:translate-y-1 hover:shadow-none transition border-2 border-kuma-brown">
                         Ver Tienda
                     </Link>
                     <Link to="/workshops" className="bg-white text-kuma-brown px-8 py-4 rounded-xl font-hand font-bold text-2xl border-2 border-kuma-brown shadow-[4px_4px_0px_0px_rgba(93,64,55,0.1)] hover:bg-kuma-cream transition">
                         Talleres
                     </Link>
                 </div>
             </div>

             {/* Collage de Fotos (Emoji Style) */}
             <div className="relative h-[400px] md:h-[500px]">
                 {/* Polaroid 1 */}
                 <div className="absolute top-0 right-0 w-64 bg-white p-3 pb-10 shadow-lg transform rotate-6 hover:rotate-0 transition duration-500 z-10 border border-gray-100">
                     <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-8 bg-kuma-sage/50 opacity-80 rotate-2"></div>
                     <div className="w-full aspect-square bg-kuma-cream flex items-center justify-center text-[8rem] border-2 border-dashed border-kuma-brown/10">
                        🖊️
                     </div>
                     <p className="font-hand text-center text-2xl mt-2 text-gray-500">Mi escritorio</p>
                 </div>
                 
                 {/* Polaroid 2 */}
                 <div className="absolute bottom-10 left-10 w-60 bg-white p-3 pb-10 shadow-lg transform -rotate-3 hover:rotate-0 transition duration-500 z-20 border border-gray-100">
                     <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-8 bg-kuma-peach/50 opacity-80 -rotate-1"></div>
                     <div className="w-full aspect-square bg-pink-50 flex items-center justify-center text-[8rem] border-2 border-dashed border-kuma-brown/10">
                        ☕
                     </div>
                     <p className="font-hand text-center text-2xl mt-2 text-gray-500">Nuevas tazas</p>
                 </div>

                 {/* Sticker Oso */}
                 <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-8xl z-30 animate-bounce drop-shadow-xl filter">
                     🐻
                 </div>
             </div>
         </div>
      </section>

      {/* Categories Grid */}
      <section>
          <div className="flex items-center gap-4 mb-8">
              <h2 className="text-4xl font-bold text-kuma-brown font-hand">Explora por Categoría</h2>
              <div className="h-1 flex-1 bg-dashed border-b-2 border-dashed border-kuma-brown/20"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { name: 'Tazas', color: 'bg-blue-100', icon: '☕', emoji: '☕' },
                { name: 'Papelería', color: 'bg-pink-100', icon: '📒', emoji: '📒' },
                { name: 'Peluches', color: 'bg-yellow-100', icon: '🧸', emoji: '🧸' },
                { name: 'Decor', color: 'bg-green-100', icon: '🌵', emoji: '🌵' },
              ].map((cat, idx) => (
                  <Link to="/shop" key={idx} className="group cursor-pointer">
                      <div className={`relative ${cat.color} p-8 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] border-2 border-transparent group-hover:border-kuma-peach transition flex flex-col items-center justify-center gap-4 hover:-translate-y-1`}>
                          <div className="text-6xl drop-shadow-sm transition duration-500 group-hover:scale-110">
                              {cat.emoji}
                          </div>
                          <p className="text-center font-hand font-bold text-2xl text-kuma-brown bg-white/50 px-4 py-1 rounded-full">{cat.name}</p>
                      </div>
                  </Link>
              ))}
          </div>
      </section>

      {/* Featured - Sticky Note Style */}
      <section className="bg-white p-8 md:p-12 rounded-[3rem] border-4 border-kuma-sage border-dashed relative mt-16">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-kuma-sage text-white px-6 py-2 font-hand font-bold text-2xl rounded-full shadow-sm">
              Favoritos del Mes 🌿
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mt-4">
              {featuredProducts.map(p => (
                  <div key={p.id} className="flex gap-6 items-center bg-kuma-cream p-4 rounded-3xl border border-kuma-brown/10 shadow-sm hover:shadow-md transition group cursor-pointer">
                      <div className="w-32 h-32 rounded-2xl overflow-hidden bg-white flex items-center justify-center text-6xl shadow-inner border border-gray-100 shrink-0 group-hover:scale-105 transition">
                          {p.image}
                      </div>
                      <div>
                          <h3 className="font-hand font-bold text-3xl text-kuma-brown mb-1">{p.name}</h3>
                          <p className="font-sans text-kuma-brown/70 text-sm mb-3 line-clamp-2">{p.description}</p>
                          <div className="flex items-center gap-3">
                              <span className="font-bold text-xl bg-kuma-peach/30 px-3 rounded-lg">${p.price.toFixed(2)}</span>
                              <Link to="/shop" className="text-kuma-brown underline decoration-2 font-bold text-sm hover:text-kuma-peach">Ver detalles</Link>
                          </div>
                      </div>
                  </div>
              ))}
          </div>
      </section>
    </div>
  );
};

export default Home;