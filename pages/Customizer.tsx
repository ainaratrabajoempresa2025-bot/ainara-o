import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Palette, Type, ShoppingCart, Wand2 } from 'lucide-react';
import { generateCreativeMessage } from '../services/geminiService';

const COLORS = [
  { name: 'Crema', hex: '#FFFDF5' },
  { name: 'Rosa Pastel', hex: '#FBCFE8' },
  { name: 'Lila Suave', hex: '#E9D5FF' },
  { name: 'Cielo', hex: '#BAE6FD' },
  { name: 'Menta', hex: '#A7F3D0' },
];

const FONTS = ['font-hand', 'font-sans', 'font-mono'];

const Customizer = () => {
  const { products, addToCart } = useShop();
  const customProducts = products.filter(p => p.customizable);
  const [selectedProduct, setSelectedProduct] = useState(customProducts[0]);
  const [customText, setCustomText] = useState('Kuma');
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [selectedFont, setSelectedFont] = useState(FONTS[0]);
  const [aiRecipient, setAiRecipient] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAiGenerate = async () => {
      if (!aiRecipient) return;
      setIsGenerating(true);
      const suggestion = await generateCreativeMessage(selectedProduct.name, aiRecipient);
      setCustomText(suggestion.replace(/"/g, ''));
      setIsGenerating(false);
  }

  const handleAddToCart = () => {
    addToCart(selectedProduct, {
        text: customText,
        color: selectedColor.name,
        font: selectedFont
    });
    alert("¡Añadido a tu cajita! 🐻");
  };

  if (!selectedProduct) return <div>Cargando taller...</div>;

  const isEmoji = !selectedProduct.image.startsWith('http');

  return (
    <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
             <h1 className="text-5xl font-hand font-bold text-kuma-brown">Estudio de Diseño</h1>
             <p className="font-sans text-gray-500">Crea algo único para ti o para regalar.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 bg-white p-8 rounded-[2rem] shadow-[8px_8px_0px_0px_#E5E7EB] border-2 border-gray-100">
            
            {/* Left: Preview (Cuaderno Style) */}
            <div className="relative bg-kuma-cream rounded-xl border-2 border-dashed border-kuma-brown/20 p-8 flex items-center justify-center aspect-square overflow-hidden">
                 {/* Washi Tape Decoration */}
                 <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-kuma-sage/40 rotate-2 z-10"></div>
                 
                 <div 
                    className="absolute inset-0 transition-colors duration-500 opacity-40"
                    style={{ backgroundColor: selectedColor.hex }}
                 ></div>

                 {isEmoji ? (
                     <div className="relative z-10 text-[10rem] drop-shadow-xl animate-pulse">
                         {selectedProduct.image}
                     </div>
                 ) : (
                     <img src={selectedProduct.image} className="relative z-10 w-3/4 h-3/4 object-contain drop-shadow-xl" />
                 )}
                 
                 <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                    <span 
                        className={`text-4xl md:text-5xl font-bold text-gray-800 drop-shadow-md -rotate-6 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-lg mt-32 ${selectedFont}`}
                        style={{ color: '#5D4037' }}
                    >
                        {customText}
                    </span>
                 </div>
            </div>

            {/* Right: Tools */}
            <div className="space-y-8">
                <div>
                    <label className="block font-hand font-bold text-2xl text-kuma-brown mb-3">1. Elige tu base</label>
                    <div className="flex gap-3 overflow-x-auto pb-2">
                        {customProducts.map(p => (
                            <button 
                                key={p.id} 
                                onClick={() => setSelectedProduct(p)}
                                className={`w-20 h-20 rounded-xl border-2 overflow-hidden transition flex items-center justify-center text-4xl bg-gray-50 ${selectedProduct.id === p.id ? 'border-kuma-brown ring-2 ring-kuma-brown/20 scale-105' : 'border-transparent opacity-70'}`}
                            >
                                {!p.image.startsWith('http') ? p.image : <img src={p.image} className="w-full h-full object-cover" />}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block font-hand font-bold text-2xl text-kuma-brown mb-3">2. Mensaje Personal</label>
                    
                    {/* AI Box */}
                    <div className="bg-purple-50 p-4 rounded-2xl border border-purple-100 mb-3">
                         <div className="flex gap-2 mb-2">
                             <input 
                                type="text" 
                                placeholder="¿Para quién es? (ej. Mamá)"
                                value={aiRecipient}
                                onChange={(e) => setAiRecipient(e.target.value)}
                                className="flex-1 bg-white p-2 rounded-lg text-sm font-sans border border-purple-100 focus:outline-none"
                             />
                             <button 
                                onClick={handleAiGenerate}
                                disabled={!aiRecipient || isGenerating}
                                className="bg-purple-400 text-white px-4 rounded-lg font-hand font-bold hover:bg-purple-500"
                             >
                                 <Wand2 className="w-4 h-4" /> Magia
                             </button>
                         </div>
                    </div>

                    <input 
                        type="text" 
                        value={customText} 
                        onChange={(e) => setCustomText(e.target.value)}
                        className="w-full font-hand text-3xl p-3 border-b-2 border-kuma-brown/30 bg-transparent focus:border-kuma-peach outline-none text-center text-kuma-brown placeholder-gray-300"
                        placeholder="Tu texto aquí..."
                    />
                </div>

                <div>
                    <label className="block font-hand font-bold text-2xl text-kuma-brown mb-3">3. Color del fondo</label>
                    <div className="flex gap-3">
                        {COLORS.map(c => (
                            <button
                                key={c.name}
                                onClick={() => setSelectedColor(c)}
                                className={`w-10 h-10 rounded-full border-2 transition transform hover:scale-110 ${selectedColor.name === c.name ? 'border-gray-400 scale-110' : 'border-gray-100'}`}
                                style={{ backgroundColor: c.hex }}
                            />
                        ))}
                    </div>
                </div>

                <button 
                    onClick={handleAddToCart}
                    className="w-full bg-kuma-brown text-white py-4 rounded-xl font-hand font-bold text-2xl shadow-[4px_4px_0px_0px_#FFCCB0] hover:translate-y-1 hover:shadow-none transition flex items-center justify-center gap-2 border-2 border-kuma-brown"
                >
                    <ShoppingCart className="w-6 h-6" />
                    Añadir (${selectedProduct.price})
                </button>
            </div>
        </div>
    </div>
  );
};

export default Customizer;