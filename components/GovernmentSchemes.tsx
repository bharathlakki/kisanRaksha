import React, { useState } from 'react';
import { IndianLanguage, Scheme } from '../types';
import { LANGUAGES } from '../constants';
import { getGovernmentSchemes } from '../services/geminiService';
import { Landmark, Search, BookOpen, UserCheck, Banknote, Languages, Loader2 } from 'lucide-react';

interface GovernmentSchemesProps {
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

const GovernmentSchemes: React.FC<GovernmentSchemesProps> = ({ isLoading, setLoading }) => {
  const [language, setLanguage] = useState<IndianLanguage>(IndianLanguage.English);
  const [stateName, setStateName] = useState('');
  const [schemes, setSchemes] = useState<Scheme[] | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stateName.trim()) return;

    setLoading(true);
    setSchemes(null);
    try {
      const data = await getGovernmentSchemes(stateName, language);
      setSchemes(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in-up pb-12">
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border-t-4 border-orange-500 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
          <h2 className="text-2xl font-bold text-orange-800 flex items-center gap-2">
            <Landmark className="w-6 h-6" />
            Government Schemes (Yojana)
          </h2>
          
          <div className="relative min-w-[180px]">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Languages className="h-4 w-4 text-orange-600" />
            </div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as IndianLanguage)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-orange-200 focus:ring-2 focus:ring-orange-500 bg-orange-50 text-orange-800 font-medium cursor-pointer"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>{lang}</option>
              ))}
            </select>
          </div>
        </div>

        <form onSubmit={handleSearch} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">State / Region</label>
            <div className="relative">
              <input 
                type="text"
                required
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                placeholder="e.g. Madhya Pradesh, Karnataka"
                className="w-full pl-4 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
              <button 
                type="submit"
                disabled={isLoading}
                className="absolute right-2 top-1.5 bottom-1.5 bg-orange-600 hover:bg-orange-700 text-white px-4 rounded-md font-medium transition-colors disabled:opacity-70"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Results */}
      {schemes && (
        <div className="space-y-6">
          {schemes.length === 0 ? (
             <div className="text-center py-10 text-gray-500 bg-white rounded-xl shadow-sm">
               No schemes found. Try a different state name.
             </div>
          ) : (
             schemes.map((scheme, idx) => (
               <div key={idx} className="bg-white rounded-xl shadow-md border-l-4 border-l-blue-600 overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="p-6">
                     <div className="flex justify-between items-start mb-4">
                        <h3 className="text-xl font-bold text-gray-900">{scheme.name}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${scheme.category === 'Central' ? 'bg-indigo-100 text-indigo-800' : 'bg-orange-100 text-orange-800'}`}>
                           {scheme.category} Govt
                        </span>
                     </div>
                     
                     <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                           <h4 className="font-bold text-green-800 mb-2 flex items-center gap-2">
                             <Banknote className="w-4 h-4" /> Benefits
                           </h4>
                           <p className="text-sm text-gray-700">{scheme.benefits}</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                           <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                             <UserCheck className="w-4 h-4" /> Eligibility
                           </h4>
                           <p className="text-sm text-gray-700">{scheme.eligibility}</p>
                        </div>
                     </div>
                     
                     <div className="mt-4 pt-4 border-t border-gray-100">
                        <h4 className="font-bold text-gray-800 mb-1 flex items-center gap-2 text-sm">
                          <BookOpen className="w-4 h-4 text-blue-500" /> How to Apply
                        </h4>
                        <p className="text-sm text-gray-600">{scheme.application_process}</p>
                     </div>
                  </div>
               </div>
             ))
          )}
        </div>
      )}
    </div>
  );
};

export default GovernmentSchemes;