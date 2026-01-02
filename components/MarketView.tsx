import React, { useState } from 'react';
import { IndianLanguage, MarketPriceResult } from '../types';
import { LANGUAGES } from '../constants';
import { getMarketPrices } from '../services/geminiService';
import { TrendingUp, Search, MapPin, ExternalLink, Languages, Loader2, DollarSign } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface MarketViewProps {
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

const MarketView: React.FC<MarketViewProps> = ({ isLoading, setLoading }) => {
  const [language, setLanguage] = useState<IndianLanguage>(IndianLanguage.English);
  const [crop, setCrop] = useState('');
  const [location, setLocation] = useState('');
  const [result, setResult] = useState<MarketPriceResult | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!crop.trim() || !location.trim()) return;

    setLoading(true);
    setResult(null);
    try {
      const data = await getMarketPrices(crop, location, language);
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in-up pb-12">
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border-t-4 border-purple-600 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
          <h2 className="text-2xl font-bold text-purple-800 flex items-center gap-2">
            <TrendingUp className="w-6 h-6" />
            Mandi Prices (Market Rate)
          </h2>
          
          <div className="relative min-w-[180px]">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Languages className="h-4 w-4 text-purple-600" />
            </div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as IndianLanguage)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-purple-200 focus:ring-2 focus:ring-purple-500 bg-purple-50 text-purple-800 font-medium cursor-pointer"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>{lang}</option>
              ))}
            </select>
          </div>
        </div>

        <form onSubmit={handleSearch} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
               <label className="block text-sm font-semibold text-gray-700 mb-2">Crop Name</label>
               <div className="relative">
                 <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                 <input 
                   type="text"
                   required
                   value={crop}
                   onChange={(e) => setCrop(e.target.value)}
                   placeholder="e.g. Onion, Soyabean"
                   className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                 />
               </div>
            </div>
            <div>
               <label className="block text-sm font-semibold text-gray-700 mb-2">Market / District</label>
               <div className="relative">
                 <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                 <input 
                   type="text"
                   required
                   value={location}
                   onChange={(e) => setLocation(e.target.value)}
                   placeholder="e.g. Lasalgaon, Indore"
                   className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                 />
               </div>
            </div>
          </div>
          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-bold text-lg shadow-md transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <TrendingUp className="w-5 h-5" />}
            Check Latest Price
          </button>
        </form>
      </div>

      {result && (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden animate-fade-in">
           <div className="bg-gradient-to-r from-purple-700 to-indigo-800 p-4 text-white flex justify-between items-center">
              <h3 className="font-bold flex items-center gap-2">
                <DollarSign className="w-5 h-5" /> Price Report
              </h3>
              <span className="text-xs bg-white/20 px-2 py-1 rounded backdrop-blur-sm">Live Estimate</span>
           </div>
           <div className="p-6 md:p-8">
              <div className="prose prose-purple max-w-none text-gray-700">
                <ReactMarkdown>{result.text}</ReactMarkdown>
              </div>
              
              {result.sourceUrl && (
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <a 
                    href={result.sourceUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-purple-600 hover:underline bg-purple-50 px-3 py-2 rounded-lg transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Source: {result.sourceTitle || "Web Search"}
                  </a>
                </div>
              )}
           </div>
        </div>
      )}
    </div>
  );
};

export default MarketView;