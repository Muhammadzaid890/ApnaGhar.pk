"use client";
import React, { useState } from 'react';
import { Search, ChevronDown, MapPin, X } from 'lucide-react';

export default function Hero() {
  const [activeType, setActiveType] = useState('RENT');
  const [city, setCity] = useState('Karachi');
  const [locationInput, setLocationInput] = useState('');
  const [suggestions, setSuggestions] = useState([]);

  // Karachi ke detail areas ki list
  const karachiAreas = [
    "DHA Phase 1", "DHA Phase 2", "DHA Phase 3", "DHA Phase 4", "DHA Phase 5", "DHA Phase 6", "DHA Phase 7", "DHA Phase 8",
    "DHA City", "Defense View", "Dhoraji Colony", "Dalmia", "Federal B Area", "Gulshan-e-Iqbal", "Gulistan-e-Jauhar",
    "North Nazimabad", "Nazimabad", "Clifton", "Korangi", "Malir", "Bahria Town Karachi", "Scheme 33",
    "Saddar", "PECHS", "Garden East", "Garden West", "Liyari", "Surjani Town", "Orangi Town", "Delhi Colony",
    "Civic Centre", "Tariq Road", "Sindhi Muslim (SMCHS)", "Lucknow Society", "Gulshan-e-Maymar"
  ];

  // Shehron ki list
  const cities = ["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Quetta", "Peshawar"];

  // Handle Location Suggestions
  const handleLocationChange = (e) => {
    const value = e.target.value;
    setLocationInput(value);
    
    if (value.length > 0) {
      // "includes" use kiya hai taaki word ke darmian se bhi search ho sake
      const filtered = karachiAreas.filter(loc => 
        loc.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  return (
    <section className="relative h-[550px] w-full flex flex-col items-center justify-center text-white px-4">
      {/* BACKGROUND IMAGE */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-500"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=2000')` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* CONTENT */}
      <div className="relative z-10 w-full max-w-5xl text-center">
        <h1 className="text-2xl md:text-3xl font-medium mb-8 tracking-wide">
          Search properties to {activeType.toLowerCase()} in Pakistan
        </h1>

        {/* TOP BUTTONS */}
        <div className="flex justify-center gap-1 mb-0">
          {['BUY', 'RENT', 'PROJECTS'].map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`px-8 py-3 font-bold transition-all border-t border-x border-white/20 rounded-t-lg
                ${activeType === type ? 'bg-white text-black' : 'bg-black/40 text-white hover:bg-black/60'}`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* SEARCH BOX MAIN */}
        <div className="bg-black/80 p-4 md:p-6 rounded-b-lg lg:rounded-tr-lg shadow-2xl">
          <div className="flex flex-col md:flex-row gap-0 items-stretch">
            
            {/* CITY SELECT */}
            <div className="bg-white text-gray-800 p-3 flex flex-col items-start border-r border-gray-200 min-w-[150px] rounded-t-lg md:rounded-l-lg md:rounded-tr-none">
              <label className="text-[10px] font-bold text-gray-400 uppercase">City</label>
              <select 
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full font-bold outline-none cursor-pointer bg-transparent text-primary"
              >
                {cities.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* LOCATION INPUT WITH SUGGESTIONS */}
            <div className="relative flex-1 bg-white text-gray-800 p-3 flex flex-col items-start min-w-[300px]">
              <label className="text-[10px] font-bold text-gray-400 uppercase">Location</label>
              <div className="flex w-full items-center">
                <input 
                  type="text"
                  placeholder="Enter Location"
                  value={locationInput}
                  onChange={handleLocationChange}
                  className="w-full font-bold outline-none placeholder:text-gray-300 text-primary"
                />
                {locationInput && (
                  <X 
                    size={16} 
                    className="text-gray-400 cursor-pointer hover:text-red-500" 
                    onClick={() => {setLocationInput(''); setSuggestions([]);}}
                  />
                )}
              </div>
              
              {/* SUGGESTIONS DROPDOWN */}
              {suggestions.length > 0 && (
                <div className="absolute left-0 top-[100%] w-full bg-white shadow-2xl rounded-b-lg z-50 overflow-hidden border-t max-h-[300px] overflow-y-auto">
                  {suggestions.map((loc, index) => (
                    <div 
                      key={index}
                      onClick={() => { setLocationInput(loc); setSuggestions([]); }}
                      className="p-3 hover:bg-gray-100 cursor-pointer text-left flex items-center gap-3 border-b last:border-0 group"
                    >
                      <MapPin size={16} className="text-secondary group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="text-sm font-bold text-gray-700">{loc}</p>
                        <p className="text-[10px] text-gray-400">{city}, Pakistan</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* FIND BUTTON - Theme Color Green */}
            <button className="bg-primary hover:bg-[#082d22] text-white px-12 py-4 font-black flex items-center justify-center gap-2 rounded-b-lg md:rounded-r-lg md:rounded-bl-none transition-all active:scale-95 shadow-lg">
              <Search size={20} strokeWidth={3} />
              FIND
            </button>
          </div>

          {/* BOTTOM OPTIONS */}
          <div className="flex flex-wrap gap-5 mt-4 text-[11px] font-bold text-white/70 uppercase tracking-widest">
            <button className="flex items-center gap-1 hover:text-secondary transition-colors"><ChevronDown size={14} /> More Options</button>
            <button className="hover:text-secondary transition-colors underline decoration-secondary/30 underline-offset-4">Change Currency</button>
            <button className="hover:text-secondary transition-colors underline decoration-secondary/30 underline-offset-4">Change Area Unit</button>
            <button 
              onClick={() => {setLocationInput(''); setSuggestions([]);}}
              className="hover:text-red-400 transition-colors"
            >
              Reset Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}