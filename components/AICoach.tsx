import React, { useState } from 'react';
import { askFitnessCoach } from '../services/geminiService';
import { Send, Bot, Loader2 } from 'lucide-react';

const AICoach: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setIsLoading(true);
    setResponse(null);
    
    // Provide general context about the current app state/user
    const context = "User is 55kg, 170cm female. Program: 3 strength days (dumbbells 4kg), 1 HIIT day.";
    const answer = await askFitnessCoach(input, context);
    
    setResponse(answer);
    setIsLoading(false);
    setInput('');
  };

  return (
    <div className="space-y-4 h-full flex flex-col">
      <div className="bg-gradient-to-r from-violet-500 to-fuchsia-500 p-6 rounded-3xl text-white shadow-lg mb-4">
        <div className="flex items-center gap-3 mb-2">
          <Bot className="w-8 h-8" />
          <h2 className="text-2xl font-bold">AI Тренер</h2>
        </div>
        <p className="opacity-90">Задай вопрос о технике упражнений, питании или восстановлении.</p>
      </div>

      <div className="flex-1 overflow-y-auto bg-white rounded-2xl p-4 shadow-sm min-h-[300px]">
        {!response && !isLoading && (
          <div className="text-center text-gray-400 mt-20">
            <p>Примеры вопросов:</p>
            <ul className="mt-2 space-y-2 text-sm">
              <li>"Как правильно делать выпады?"</li>
              <li>"Что съесть после тренировки?"</li>
              <li>"Почему болят мышцы?"</li>
            </ul>
          </div>
        )}

        {isLoading && (
          <div className="flex justify-center items-center h-full text-violet-500">
            <Loader2 className="animate-spin w-8 h-8" />
          </div>
        )}

        {response && (
          <div className="prose prose-slate max-w-none">
             <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <p className="text-slate-800 whitespace-pre-wrap">{response}</p>
             </div>
          </div>
        )}
      </div>

      <form onSubmit={handleAsk} className="flex gap-2 mt-auto pt-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Спроси тренера..."
          className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 bg-white"
        />
        <button 
          type="submit" 
          disabled={isLoading || !input.trim()}
          className="bg-violet-600 text-white p-3 rounded-xl hover:bg-violet-700 disabled:opacity-50 transition-colors"
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default AICoach;