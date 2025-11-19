import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Mail, Phone, Send } from 'lucide-react';
import { generateChatResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

const Contact = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
      { role: 'model', text: '¡Hola! Soy Kuma 🐻. ¿En qué puedo ayudarte hoy?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
      if (!inputValue.trim()) return;
      
      const userMsg: ChatMessage = { role: 'user', text: inputValue };
      setMessages(prev => [...prev, userMsg]);
      setInputValue('');
      setIsLoading(true);

      const history = messages.map(m => `${m.role === 'user' ? 'Customer' : 'Kuma'}: ${m.text}`).join('\n');
      const reply = await generateChatResponse(history, userMsg.text);

      setMessages(prev => [...prev, { role: 'model', text: reply }]);
      setIsLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-800">Contáctanos</h1>
        <p className="text-gray-500 mt-2">¡Nos encantaría saber de ti!</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
          {/* Info Card */}
          <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-pink-50">
                  <h3 className="font-bold text-lg mb-4">Visita KumaDreams</h3>
                  <div className="space-y-4 text-gray-600">
                      <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-pink-500">
                              <MapPin className="w-5 h-5" />
                          </div>
                          <p>Av. Kawaii 123, Ciudad de los Sueños</p>
                      </div>
                      <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-500">
                              <Mail className="w-5 h-5" />
                          </div>
                          <p>hola@kumadreams.com</p>
                      </div>
                      <div className="flex items-center gap-3">
                           <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-500">
                              <Phone className="w-5 h-5" />
                          </div>
                          <p>+1 (555) 123-4567</p>
                      </div>
                  </div>
              </div>
              
              {/* Simulated Map */}
              <div className="h-64 bg-gray-200 rounded-3xl overflow-hidden relative shadow-md">
                   <img 
                    src="https://static-maps.yandex.ru/1.x/?ll=-73.935242,40.730610&spn=0.016457,0.00619&l=map" 
                    className="w-full h-full object-cover opacity-80" 
                    alt="Map" 
                   />
                   <div className="absolute inset-0 flex items-center justify-center">
                       <MapPin className="w-10 h-10 text-pink-600 drop-shadow-lg animate-bounce" />
                   </div>
              </div>
          </div>

          {/* Chat Interface */}
          <div className="bg-white rounded-3xl shadow-xl border border-pink-100 overflow-hidden flex flex-col h-[500px]">
              <div className="bg-pink-50 p-4 border-b border-pink-100 flex items-center gap-2">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-sm shadow-sm">🐻</div>
                  <div>
                      <h3 className="font-bold text-gray-800 text-sm">Chat con Kuma</h3>
                      <p className="text-xs text-gray-500">Responde al instante</p>
                  </div>
              </div>
              
              <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gray-50/50">
                  {messages.map((m, i) => (
                      <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                              m.role === 'user' 
                              ? 'bg-pink-500 text-white rounded-br-none' 
                              : 'bg-white text-gray-700 shadow-sm border border-gray-100 rounded-bl-none'
                          }`}>
                              {m.text}
                          </div>
                      </div>
                  ))}
                  {isLoading && (
                      <div className="flex justify-start">
                          <div className="bg-white p-3 rounded-2xl rounded-bl-none shadow-sm text-xs text-gray-400 animate-pulse">
                              Kuma está escribiendo... 🐻
                          </div>
                      </div>
                  )}
                  <div ref={messagesEndRef} />
              </div>

              <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
                  <input 
                      type="text" 
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                      placeholder="Pregúntale algo a Kuma..."
                      className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-300"
                  />
                  <button 
                    onClick={handleSend}
                    className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center text-white hover:bg-pink-600 transition"
                  >
                      <Send className="w-4 h-4 ml-0.5" />
                  </button>
              </div>
          </div>
      </div>
    </div>
  );
};

export default Contact;