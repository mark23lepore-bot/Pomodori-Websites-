import React, { useState } from 'react';
import { sendMessageToOracle } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Send, Loader2 } from 'lucide-react';

const Oracle: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'I am the Spirit of Pomodori. Indesiderato, immacolato, intrepido. Ask me what you crave.' }
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setLoading(true);

    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);

    const history = messages.map(m => `${m.role}: ${m.text}`);
    const response = await sendMessageToOracle(history, userMsg);

    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setLoading(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-pomodoro-cream raw-border p-4 md:p-8 mt-12 relative">
      <div className="absolute -top-6 -right-6 bg-pomodoro-red text-white px-4 py-2 font-bold transform rotate-6 raw-border">
        The Oracle
      </div>
      
      <div className="h-64 md:h-80 overflow-y-auto mb-4 space-y-4 p-2 border-2 border-pomodoro-red/20">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 text-sm md:text-base font-medium ${
              msg.role === 'user' 
                ? 'bg-pomodoro-blue text-white rounded-tl-2xl rounded-br-2xl' 
                : 'bg-pomodoro-red text-white rounded-tr-2xl rounded-bl-2xl'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
            <div className="flex justify-start">
                <div className="bg-pomodoro-red/50 text-white p-3 rounded-tr-2xl rounded-bl-2xl flex items-center">
                    <Loader2 className="w-4 h-4 animate-spin mr-2" /> Rippening...
                </div>
            </div>
        )}
      </div>

      <div className="flex gap-2">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask the tomato..."
          className="flex-1 p-3 border-2 border-pomodoro-dark bg-white focus:outline-none focus:border-pomodoro-red font-mono"
        />
        <button 
          onClick={handleSend}
          disabled={loading}
          className="bg-pomodoro-dark text-white p-3 hover:bg-pomodoro-red transition-colors disabled:opacity-50"
        >
          <Send className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default Oracle;