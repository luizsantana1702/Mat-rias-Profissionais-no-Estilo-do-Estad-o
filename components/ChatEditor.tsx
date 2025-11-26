import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Edit2, X, Check } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

interface ChatEditorProps {
  onRefine: (instruction: string) => void;
  onEditAndResend: (index: number, newText: string) => void;
  isLoading: boolean;
  messages: Message[];
}

const ChatEditor: React.FC<ChatEditorProps> = ({ onRefine, onEditAndResend, isLoading, messages }) => {
  const [input, setInput] = useState('');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editInput, setEditInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    onRefine(input);
    setInput('');
  };

  const startEditing = (index: number, text: string) => {
    setEditingIndex(index);
    setEditInput(text);
  };

  const cancelEditing = () => {
    setEditingIndex(null);
    setEditInput('');
  };

  const saveEdit = (index: number) => {
    if (!editInput.trim()) return;
    onEditAndResend(index, editInput);
    setEditingIndex(null);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full flex flex-col">
      <div className="p-4 border-b border-gray-100 bg-gray-50 rounded-t-lg">
        <h3 className="font-bold text-gray-800 flex items-center">
          <Bot size={18} className="mr-2 text-red-700" />
          Chat com Editor
        </h3>
        <p className="text-xs text-gray-500 mt-1">
          Peça ajustes de tom, cortes ou mudanças de estilo.
        </p>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.length === 0 && (
           <div className="text-center text-gray-400 text-sm mt-10">
              Nenhuma conversa iniciada.<br/>Gere uma matéria primeiro.
           </div>
        )}
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`relative max-w-[85%] rounded-lg p-3 text-sm shadow-sm group ${
                msg.role === 'user'
                  ? 'bg-red-600 text-white rounded-br-none'
                  : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
              }`}
            >
              {editingIndex === idx ? (
                <div className="flex flex-col gap-2 min-w-[200px]">
                    <textarea 
                        value={editInput}
                        onChange={(e) => setEditInput(e.target.value)}
                        className="w-full p-2 text-gray-800 bg-white rounded text-sm border border-red-300 focus:outline-none"
                        rows={3}
                    />
                    <div className="flex justify-end space-x-2">
                        <button onClick={cancelEditing} className="p-1 text-red-200 hover:text-white bg-red-800 rounded">
                            <X size={14} />
                        </button>
                        <button onClick={() => saveEdit(idx)} className="p-1 text-green-200 hover:text-white bg-green-700 rounded">
                            <Check size={14} />
                        </button>
                    </div>
                </div>
              ) : (
                <>
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                    {msg.role === 'user' && !isLoading && (
                        <button 
                            onClick={() => startEditing(idx, msg.text)}
                            className="absolute -left-8 top-2 p-1 text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity"
                            title="Editar mensagem"
                        >
                            <Edit2 size={14} />
                        </button>
                    )}
                </>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="bg-white text-gray-500 border border-gray-200 rounded-lg rounded-bl-none p-3 text-sm shadow-sm">
                <span className="animate-pulse">Digitando...</span>
             </div>
          </div>
        )}
      </div>

      <div className="p-3 border-t border-gray-200 bg-white rounded-b-lg">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ex: Deixe o título mais curto..."
            disabled={isLoading}
            className="w-full bg-gray-100 text-gray-800 rounded-full py-2 pl-4 pr-10 outline-none focus:ring-2 focus:ring-red-500 text-sm"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-2 p-1 bg-red-700 text-white rounded-full hover:bg-red-800 disabled:opacity-50 transition-colors"
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatEditor;