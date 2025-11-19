import React from 'react';
import { useShop } from '../context/ShopContext';
import { Calendar, MapPin, Clock } from 'lucide-react';

const Workshops = () => {
  const { workshops, bookWorkshop } = useShop();

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="text-center">
        <h1 className="text-5xl font-hand font-bold text-kuma-brown mb-2">Talleres</h1>
        <div className="inline-block w-20 h-1 bg-kuma-peach rounded-full"></div>
        <p className="text-gray-600 font-sans mt-4">Aprende, crea y conoce gente bonita.</p>
      </div>

      <div className="space-y-8">
        {workshops.map(ws => (
            <div key={ws.id} className="bg-white p-6 md:p-8 rounded-[2rem] border-2 border-dashed border-kuma-brown/20 flex flex-col md:flex-row gap-8 items-center relative shadow-sm hover:shadow-md transition group">
                {/* Date Badge */}
                <div className="absolute -top-4 -left-4 bg-kuma-peach text-kuma-brown p-4 rounded-2xl font-hand font-bold text-center shadow-sm transform -rotate-6 z-20">
                    <span className="text-3xl block leading-none">{new Date(ws.date).getDate()}</span>
                    <span className="text-sm uppercase">{new Date(ws.date).toLocaleString('es-ES', { month: 'short' })}</span>
                </div>

                <div className="w-full md:w-1/3 aspect-video rounded-2xl overflow-hidden shadow-inner rotate-2 group-hover:rotate-0 transition duration-500 bg-kuma-cream flex items-center justify-center text-8xl">
                    {/* Emoji render logic included directly here for workshops too */}
                    {!ws.image.startsWith('http') ? ws.image : <img src={ws.image} className="w-full h-full object-cover" alt={ws.title} />}
                </div>

                <div className="flex-1 text-center md:text-left">
                    <h3 className="text-3xl font-hand font-bold text-kuma-brown mb-2">{ws.title}</h3>
                    <p className="text-gray-500 font-sans mb-6">{ws.description}</p>
                    
                    <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-6 text-sm font-bold text-gray-500 bg-kuma-cream p-4 rounded-xl inline-block">
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-kuma-sage" />
                            {new Date(ws.date).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-kuma-sage" />
                            Kuma Studio
                        </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                        <span className="text-3xl font-hand font-bold text-kuma-brown">${ws.price}</span>
                        <button 
                            onClick={() => bookWorkshop(ws.id)}
                            disabled={ws.spotsLeft === 0}
                            className={`px-6 py-3 rounded-xl font-hand font-bold text-xl transition border-2 ${ws.spotsLeft > 0 ? 'bg-white text-kuma-brown border-kuma-brown hover:bg-kuma-brown hover:text-white' : 'bg-gray-100 text-gray-400 border-gray-200'}`}
                        >
                            {ws.spotsLeft > 0 ? 'Reservar Plaza' : 'Lleno'}
                        </button>
                    </div>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default Workshops;