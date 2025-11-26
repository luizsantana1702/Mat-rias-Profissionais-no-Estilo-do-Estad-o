import React, { useState } from 'react';
import { ArticleData } from '../services/gemini';
import { Share2, MessageSquare, Bookmark, Copy, Check, Clock } from 'lucide-react';

interface ArticleViewProps {
  article: ArticleData | null;
  isLoading: boolean;
  version?: number;
  isLatest?: boolean;
}

const ArticleView: React.FC<ArticleViewProps> = ({ article, isLoading, version = 1, isLatest = true }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!article) return;
    const textToCopy = `${article.headline}\n${article.subheadline}\n\n${article.lead}\n\n${article.body}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 min-h-[600px] flex flex-col items-center justify-center animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6 mb-8"></div>
        <div className="space-y-3 w-full">
          <div className="h-3 bg-gray-200 rounded w-full"></div>
          <div className="h-3 bg-gray-200 rounded w-full"></div>
          <div className="h-3 bg-gray-200 rounded w-4/5"></div>
        </div>
        <p className="mt-8 text-gray-400 font-medium">O editor está escrevendo a nova versão...</p>
      </div>
    );
  }

  if (!article) {
    return null; // Handled in parent for empty state
  }

  return (
    <div className={`bg-white rounded-lg shadow-sm border transition-all duration-300 flex flex-col h-full relative ${isLatest ? 'border-red-200 ring-1 ring-red-100 shadow-md' : 'border-gray-200 opacity-80 hover:opacity-100'}`}>
      
      {/* Version Header */}
      <div className="flex items-center justify-between px-6 py-3 bg-gray-50 border-b border-gray-100">
        <div className="flex items-center space-x-2">
            <span className="font-bold text-xs uppercase tracking-wider text-gray-500 flex items-center">
                <Clock size={14} className="mr-1" />
                Versão {version}
            </span>
            {isLatest && (
                <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                    Mais Recente
                </span>
            )}
        </div>
        
        <button 
            onClick={handleCopy}
            className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium shadow-sm transition-all ${copied ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
        >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            <span>{copied ? 'Copiado' : 'Copiar Texto'}</span>
        </button>
      </div>

      {/* Article Content */}
      <div className="p-8 flex-1">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight tracking-tight">
            {article.headline}
          </h1>
          <h2 className="text-lg text-gray-500 mb-6 font-light leading-snug">
            {article.subheadline}
          </h2>

          <div className="flex items-center justify-between border-t border-b border-gray-100 py-3 mb-8">
             <div className="text-xs text-gray-500">
                Por <span className="font-bold text-red-700">Redação AI</span> — São Paulo
             </div>
             <div className="flex space-x-3 text-gray-400">
                <Share2 size={18} className="cursor-pointer hover:text-red-700" />
                <MessageSquare size={18} className="cursor-pointer hover:text-red-700" />
                <Bookmark size={18} className="cursor-pointer hover:text-red-700" />
             </div>
          </div>

          <div className="prose prose-lg max-w-none text-gray-800 font-serif leading-relaxed">
            <p className="font-bold text-gray-900 mb-6 first-letter:text-3xl first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:leading-none">
              {article.lead}
            </p>
            {article.body.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="mb-5 text-lg">
                {paragraph}
              </p>
            ))}
          </div>
          
          {article.editorNotes && (
            <div className="mt-10 bg-blue-50 p-4 rounded-md border-l-4 border-blue-500 text-sm text-blue-900">
              <p className="font-bold mb-1 flex items-center">
                 Nota do Editor:
              </p>
              {article.editorNotes}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ArticleView;