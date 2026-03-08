"use client";

import React, { useState } from 'react';
import { Home, Search, Plus, User, ChevronDown, Menu, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  const [activeTab, setActiveTab] = useState('buy');
  const [activeSubTab, setActiveSubTab] = useState('homes'); // Default Home active

  return (
    <nav className="w-full shadow-sm sticky top-0 z-50 font-sans">
      {/* 1. TOP GREEN BAR */}
      <div className="bg-primary text-white py-2 px-4 md:px-10 flex items-center justify-between overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-6 text-[12px] font-bold whitespace-nowrap">
          <Link href="/" className="hover:text-secondary transition-colors">
            <Home size={18} fill="white" />
          </Link>
          <span className="cursor-pointer border-b-2 border-secondary pb-0.5">PROPERTIES</span>
          <span className="cursor-pointer hover:text-secondary">PLOT FINDER</span>
          <span className="hidden lg:block cursor-pointer hover:text-secondary">AREA GUIDES</span>
          <div className="flex items-center gap-1 cursor-pointer hover:text-secondary uppercase">
            Tools <ChevronDown size={14}/>
          </div>
        </div>

        <div className="flex items-center gap-4 ml-4">
          <button className="bg-white text-primary flex items-center gap-1 px-3 py-1.5 rounded font-black text-[11px] hover:bg-secondary hover:text-white transition-all">
            <Plus size={14} strokeWidth={3} /> ADD PROPERTY
          </button>
          <div className="flex items-center gap-3 border-l border-white/20 pl-3">
             <span className="text-lg font-bold cursor-pointer hover:text-secondary leading-none">اردو</span>
             <User size={20} className="cursor-pointer hover:text-secondary" />
          </div>
        </div>
      </div>

      {/* 2. MAIN WHITE BAR */}
      <div className="bg-white border-b py-3 px-4 md:px-10 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-10">
        
        {/* Logo */}
        <Link href="/" className="flex flex-col min-w-max">
          <span className="text-2xl font-black text-primary leading-none tracking-tighter">
            ApnaGhar<span className="text-secondary">.pk</span>
          </span>
          <span className="text-[10px] font-bold text-secondary tracking-widest  mt-0.5">
            Dhundein, ApnaGhar
          </span>
        </Link>

        {/* Dynamic Navigation */}
        <div className="flex items-center gap-4 text-[13px] font-bold overflow-x-auto no-scrollbar w-full">
          
          {/* Main Tab: BUY */}
          <button 
            onClick={() => setActiveTab('buy')}
            className={`flex items-center gap-1 uppercase transition-colors whitespace-nowrap ${activeTab === 'buy' ? 'text-primary' : 'text-gray-400 hover:text-primary'}`}
          >
            BUY <ChevronRight size={14} className="text-gray-300" />
          </button>

          {/* Sub Menu for BUY */}
          {activeTab === 'buy' && (
            <div className="flex items-center gap-6 border-l pl-4 border-gray-200">
              {['homes', 'plots', 'commercial'].map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveSubTab(item)}
                  className={`uppercase transition-all duration-300 relative py-1
                    ${activeSubTab === item 
                      ? 'text-primary border-b-2 border-primary' 
                      : 'text-gray-400 hover:text-primary hover:border-b-2 hover:border-primary'
                    }`}
                >
                  {item}
                </button>
              ))}
            </div>
          )}

          <div className="h-4 w-[1px] bg-gray-300 mx-2 hidden lg:block"></div>

          {/* Main Tab: RENT */}
          <button 
            onClick={() => setActiveTab('rent')}
            className={`flex items-center gap-1 uppercase transition-colors whitespace-nowrap ${activeTab === 'rent' ? 'text-primary' : 'text-gray-400 hover:text-primary'}`}
          >
            RENT
          </button>

          <Link href="#" className="text-gray-400 hover:text-primary hover:border-b-2 hover:border-primary py-1 uppercase whitespace-nowrap">AGENTS</Link>
          <Link href="#" className="text-gray-400 hover:text-primary hover:border-b-2 hover:border-primary py-1 uppercase whitespace-nowrap">NEW PROJECTS</Link>
        </div>
      </div>
    </nav>
  );
}