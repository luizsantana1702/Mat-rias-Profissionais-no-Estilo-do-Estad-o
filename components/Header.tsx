import React from 'react';
import { Search, User, Menu } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="w-full bg-white py-1 px-4 border-b border-gray-200 hidden md:block">
        <div className="container mx-auto flex items-center justify-between text-sm font-bold text-gray-600">
          <div className="flex space-x-4">
            <span className="text-blue-600 cursor-pointer hover:text-blue-800">globo.com</span>
            <span className="text-red-600 cursor-pointer hover:text-red-800">g1</span>
            <span className="text-green-600 cursor-pointer hover:text-green-800">ge</span>
            <span className="text-orange-500 cursor-pointer hover:text-orange-700">gshow</span>
            <span className="text-red-500 cursor-pointer hover:text-red-700">globoplay</span>
            <span className="text-gray-600 cursor-pointer hover:text-gray-800">o globo</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-500 cursor-pointer hover:text-gray-700">
            <User size={16} />
            <span>Conta Globo</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="g1-red text-white py-3 px-4 shadow-md sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-1 font-bold uppercase text-sm hover:opacity-80">
              <Menu size={24} />
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>

          <div className="flex items-center justify-center flex-1">
             {/* G1 Logo */}
             <div className="font-bold text-3xl sm:text-4xl tracking-tighter italic pr-3 sm:pr-4 cursor-pointer hover:opacity-90">g1</div>
             
             {/* Divider & Powered By */}
             <div className="border-l border-white/30 pl-3 sm:pl-4 flex items-center space-x-2 sm:space-x-3">
                <span className="text-[10px] font-medium uppercase tracking-widest opacity-90 hidden sm:inline-block mb-1">Powered by</span>
                
                {/* Sebraiano Logo Construction */}
                <div className="flex flex-col items-center justify-center group cursor-pointer transform scale-90 sm:scale-100">
                    {/* Top Bars */}
                    <div className="flex flex-col space-y-[3px] mb-[2px]">
                         <div className="w-10 h-[4px] bg-white skew-x-[-20deg]"></div>
                         <div className="w-10 h-[4px] bg-white skew-x-[-20deg]"></div>
                    </div>
                    
                    {/* Text */}
                    <span className="text-xl font-black tracking-wider uppercase italic leading-none py-[1px]">Sebraiano</span>
                    
                    {/* Bottom Bars */}
                    <div className="flex flex-col space-y-[3px] mt-[2px]">
                         <div className="w-10 h-[4px] bg-white skew-x-[-20deg]"></div>
                         <div className="w-10 h-[4px] bg-white skew-x-[-20deg]"></div>
                    </div>
                </div>
             </div>
          </div>

          <div className="flex items-center">
             <div className="relative hidden sm:flex items-center">
                <Search className="absolute left-2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="BUSCAR" 
                  className="bg-red-800 text-white placeholder-gray-300 pl-8 pr-2 py-1 rounded text-sm focus:outline-none focus:bg-red-900 transition-colors"
                />
             </div>
             <button className="sm:hidden">
                <Search size={24} />
             </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;