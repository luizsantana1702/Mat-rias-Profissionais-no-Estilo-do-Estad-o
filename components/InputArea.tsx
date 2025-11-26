import React, { useState } from 'react';
import { Sparkles, AlertCircle } from 'lucide-react';
import { InputData } from '../services/gemini';

interface InputAreaProps {
  onSubmit: (data: InputData) => void;
  isLoading: boolean;
}

const InputArea: React.FC<InputAreaProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<InputData>({
    rawData: '',
    inventions: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (!formData.rawData.trim()) return;
    onSubmit(formData);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-full flex flex-col">
      <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
        <span className="w-1 h-6 bg-red-700 mr-2 block"></span>
        Pauta e Dados
      </h2>
      
      <div className="space-y-6 flex-1 overflow-y-auto pr-2">
        
        {/* Main Data Input */}
        <div className="flex-1 flex flex-col h-[60%]">
          <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
            Informações da Matéria (Cole tudo aqui)
          </label>
          <textarea
            name="rawData"
            value={formData.rawData}
            onChange={handleChange}
            placeholder={`Cole aqui todas as informações disponíveis:

- Fatos Principais (Quem, O quê, Quando, Onde)
- Declarações e Aspas
- Contexto e Histórico
- Dados estatísticos
- Descrição de imagens/vídeos (multimídia)
- Links de referência`}
            className="w-full flex-1 p-4 border border-gray-300 rounded focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none text-sm resize-none bg-gray-50"
          />
        </div>

        {/* Inventions Input */}
        <div className="flex flex-col h-[30%]">
          <label className="block text-xs font-bold text-red-600 uppercase mb-2 flex items-center">
            <AlertCircle size={14} className="mr-1" />
            O que tenho que inventar? (Permissão criativa)
          </label>
          <textarea
            name="inventions"
            value={formData.inventions}
            onChange={handleChange}
            placeholder="Se faltar informação, o que posso criar? Ex: 'Invente um nome para a testemunha', 'Descreva o ambiente como caótico', 'Crie um cenário fictício para ilustrar'."
            className="w-full h-full p-4 border border-red-200 rounded focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none text-sm resize-none bg-red-50"
          />
        </div>

      </div>

      <div className="mt-6 pt-4 border-t border-gray-100">
        <button
          onClick={handleSubmit}
          disabled={isLoading || !formData.rawData}
          className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded font-bold text-white transition-all ${
            isLoading || !formData.rawData 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-red-700 hover:bg-red-800 shadow-lg hover:shadow-xl'
          }`}
        >
          {isLoading ? (
            <span className="animate-pulse">Escrevendo Matéria...</span>
          ) : (
            <>
              <Sparkles size={18} />
              <span>Escrever Matéria</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default InputArea;