import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import InputArea from './components/InputArea';
import ArticleView from './components/ArticleView';
import ChatEditor from './components/ChatEditor';
import { generateNewsArticle, refineArticleWithEditor, InputData, ArticleData } from './services/gemini';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

const App: React.FC = () => {
  // Change from single article to array of articles to support history/versions
  const [articles, setArticles] = useState<ArticleData[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [historyStr, setHistoryStr] = useState<string[]>([]); // For context to AI
  
  // Ref for auto-scrolling to new versions
  const articlesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when a new article version is added
  useEffect(() => {
    if (articles.length > 0) {
      articlesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [articles.length]);

  const handleGenerate = async (input: InputData) => {
    setIsGenerating(true);
    setChatMessages([]); // Reset chat on new article
    setHistoryStr([]);
    setArticles([]); // Reset articles
    
    try {
      const newArticle = await generateNewsArticle(input);
      setArticles([newArticle]);
      
      // Add initial message from system
      const initialMsg: ChatMessage = {
        role: 'assistant',
        text: 'Matéria gerada com sucesso seguindo os padrões do Estadão. Alguma alteração necessária?'
      };
      setChatMessages([initialMsg]);
      setHistoryStr([`Assistant: ${initialMsg.text}`]);
    } catch (error) {
      alert("Erro ao gerar matéria. Verifique a chave da API.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRefine = async (instruction: string) => {
    if (articles.length === 0) return;
    
    const currentLatestArticle = articles[articles.length - 1];
    
    // Add user message immediately
    const userMsg: ChatMessage = { role: 'user', text: instruction };
    setChatMessages(prev => [...prev, userMsg]);
    
    // Update history string
    const newHistoryStr = [...historyStr, `User: ${instruction}`];
    setHistoryStr(newHistoryStr);

    setIsGenerating(true);
    try {
      const result = await refineArticleWithEditor(currentLatestArticle, instruction, newHistoryStr);
      
      // Append the new version instead of replacing
      setArticles(prev => [...prev, result.article]);
      
      const aiMsg: ChatMessage = { role: 'assistant', text: result.reply };
      setChatMessages(prev => [...prev, aiMsg]);
      setHistoryStr(prev => [...prev, `Assistant: ${result.reply}`]);
    } catch (error) {
       alert("Erro ao refinar matéria.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEditAndResend = async (index: number, newText: string) => {
    if (articles.length === 0) return;
    
    // We always refine based on the latest article context available *before* this split,
    // but for simplicity in this linear version, we take the absolutely latest article generated
    // to apply the *new* logic, or we could try to find which article corresponded to that chat turn.
    // Given the request "voltar a respostas... escrever outra por cima", stacking new versions at the bottom is the safest UX.
    const currentLatestArticle = articles[articles.length - 1];

    // Truncate messages and history up to the edited message
    const newChatMessages = chatMessages.slice(0, index);
    const newHistoryStr = historyStr.slice(0, index);

    // Add the edited message as new
    const userMsg: ChatMessage = { role: 'user', text: newText };
    setChatMessages([...newChatMessages, userMsg]);
    
    const updatedHistoryStr = [...newHistoryStr, `User: ${newText}`];
    setHistoryStr(updatedHistoryStr);

    setIsGenerating(true);
    try {
      const result = await refineArticleWithEditor(currentLatestArticle, newText, updatedHistoryStr);
      
      // Add new version
      setArticles(prev => [...prev, result.article]);
      
      const aiMsg: ChatMessage = { role: 'assistant', text: result.reply };
      setChatMessages(prev => [...prev, aiMsg]);
      setHistoryStr(prev => [...prev, `Assistant: ${result.reply}`]);
    } catch (error) {
       alert("Erro ao refinar matéria.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F2F2]">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-120px)] min-h-[600px]">
          
          {/* Left Column: Input Form */}
          <div className="hidden xl:block xl:col-span-3 h-full">
            <InputArea onSubmit={handleGenerate} isLoading={isGenerating} />
          </div>
          
          {/* Mobile/Tablet Input Trigger */}
           <div className="xl:hidden col-span-12 mb-4">
             <details className="bg-white p-4 rounded shadow">
                <summary className="font-bold text-red-700 cursor-pointer">Abrir Formulário de Pauta</summary>
                <div className="mt-4 h-[500px]">
                   <InputArea onSubmit={handleGenerate} isLoading={isGenerating} />
                </div>
             </details>
           </div>

          {/* Center Column: Article Display (Scrollable List of Versions) */}
          <div className="col-span-12 lg:col-span-8 xl:col-span-6 h-full overflow-y-auto pr-2 scrollbar-hide">
            <div className="space-y-8 pb-8">
              {articles.length === 0 && !isGenerating && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 flex flex-col items-center justify-center text-center h-full min-h-[400px]">
                  <div className="bg-gray-100 p-6 rounded-full mb-4">
                    <span className="text-4xl">📰</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Nenhuma matéria gerada</h3>
                  <p className="text-gray-500 max-w-md">
                    Preencha os dados ao lado e clique em "Escrever Matéria" para começar.
                  </p>
                </div>
              )}

              {articles.map((articleData, idx) => (
                <div key={idx} className="w-full">
                   <ArticleView 
                      article={articleData} 
                      isLoading={false} 
                      version={idx + 1} 
                      isLatest={idx === articles.length - 1}
                   />
                </div>
              ))}

              {isGenerating && (
                 <div className="w-full">
                    <ArticleView article={null} isLoading={true} />
                 </div>
              )}
              
              <div ref={articlesEndRef} />
            </div>
          </div>

          {/* Right Column: Editor Chat */}
          <div className="col-span-12 lg:col-span-4 xl:col-span-3 h-full">
            <ChatEditor 
              onRefine={handleRefine} 
              onEditAndResend={handleEditAndResend}
              isLoading={isGenerating} 
              messages={chatMessages} 
            />
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;