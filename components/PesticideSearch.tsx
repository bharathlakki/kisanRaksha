import React, { useState, useRef } from 'react';
import { IndianLanguage, PesticideDetails } from '../types';
import { LANGUAGES, LANGUAGE_DATA } from '../constants';
import { Search, FlaskConical, Leaf, AlertTriangle, Droplets, Clock, ShieldAlert, Mic, MicOff, Languages, ChevronRight, Sprout, Target, HelpCircle, ArrowRight } from 'lucide-react';

interface PesticideSearchProps {
  onSearch: (name: string, language: string) => void;
  isLoading: boolean;
  result: PesticideDetails | null;
  onReset: () => void;
}

const PesticideSearch: React.FC<PesticideSearchProps> = ({ onSearch, isLoading, result, onReset }) => {
  const [language, setLanguage] = useState<IndianLanguage>(IndianLanguage.English);
  const [query, setQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;

    recognition.lang = LANGUAGE_DATA[language].code;
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      setQuery(event.results[0][0].transcript);
    };

    recognition.start();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query, language);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    onSearch(suggestion, language);
  };

  // Helper to get susceptibility color
  const getSusceptibilityColor = (level: string) => {
    switch (level) {
      case 'High': return 'bg-green-100 text-green-800 border-green-200';
      case 'Moderate': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // If we have a result
  if (result) {
    // CASE: Pesticide Not Found - Show Suggestions
    if (result.type === 'Unknown') {
      return (
        <div className="space-y-6 pb-12 animate-fade-in-up">
           <button 
            onClick={onReset}
            className="flex items-center text-gray-600 hover:text-gray-900 font-medium transition-colors"
          >
            <ChevronRight className="w-4 h-4 rotate-180 mr-1" />
            Back to Search
          </button>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 p-8 text-center">
             <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
               <HelpCircle className="w-8 h-8 text-orange-500" />
             </div>
             <h3 className="text-xl font-bold text-gray-800 mb-2">Pesticide Not Found</h3>
             <p className="text-gray-500 mb-6 max-w-md mx-auto">
               We couldn't find details for <span className="font-bold text-gray-800">"{query}"</span>. 
               It might be misspelled or not in our database.
             </p>

             {result.suggestions && result.suggestions.length > 0 && (
               <div className="text-left bg-stone-50 rounded-xl p-6 border border-stone-200">
                  <h4 className="font-bold text-stone-700 mb-4 flex items-center gap-2">
                    <Search className="w-4 h-4" />
                    Did you mean one of these?
                  </h4>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {result.suggestions.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSuggestionClick(item)}
                        className="flex items-center justify-between p-3 bg-white border border-stone-200 rounded-lg hover:border-blue-400 hover:shadow-md transition-all group text-left"
                      >
                        <span className="font-medium text-stone-700 group-hover:text-blue-700">{item}</span>
                        <ArrowRight className="w-4 h-4 text-stone-300 group-hover:text-blue-500" />
                      </button>
                    ))}
                  </div>
               </div>
             )}
          </div>
        </div>
      );
    }

    // CASE: Pesticide Found - Show Details
    return (
      <div className="space-y-6 pb-12">
        <button 
          onClick={onReset}
          className="flex items-center text-green-700 hover:text-green-900 font-medium transition-colors animate-fade-in"
        >
          <ChevronRight className="w-4 h-4 rotate-180 mr-1" />
          Back to Search
        </button>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 animate-fade-in-up">
          <div className={`p-6 text-white ${result.type === 'Organic' ? 'bg-green-700' : 'bg-blue-700'}`}>
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-3xl font-bold mb-2">{result.name}</h2>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-sm font-medium backdrop-blur-sm border border-white/30">
                  {result.type === 'Organic' ? <Leaf className="w-4 h-4" /> : <FlaskConical className="w-4 h-4" />}
                  {result.type} Solution
                </span>
              </div>
            </div>
          </div>
          
          <div className="p-6 md:p-8 space-y-8">
            <div className="animate-fade-in-up delay-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">{result.description}</p>
            </div>

            {/* Target Pests & Crops Grid */}
            <div className="grid md:grid-cols-2 gap-6 animate-fade-in-up delay-200">
              <div className="bg-stone-50 rounded-xl p-5 border border-stone-200">
                 <h4 className="font-bold text-stone-800 mb-3 flex items-center gap-2">
                   <AlertTriangle className="w-5 h-5 text-orange-500" />
                   Target Pests
                 </h4>
                 <div className="flex flex-wrap gap-2">
                   {result.target_pests.map((pest, i) => (
                     <span key={i} className="px-3 py-1 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 shadow-sm">
                       {pest}
                     </span>
                   ))}
                 </div>
              </div>

              <div className="bg-stone-50 rounded-xl p-5 border border-stone-200">
                 <h4 className="font-bold text-stone-800 mb-3 flex items-center gap-2">
                   <Leaf className="w-5 h-5 text-green-600" />
                   Target Crops
                 </h4>
                 <div className="flex flex-wrap gap-2">
                   {result.target_crops?.map((crop, i) => (
                     <span key={i} className="px-3 py-1 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 shadow-sm">
                       {crop}
                     </span>
                   )) || <span className="text-sm text-gray-500">General use</span>}
                 </div>
              </div>
            </div>

            {/* Pest Lifecycle Section */}
            {result.pest_lifecycle && result.pest_lifecycle.stages && (
              <div className="bg-gradient-to-r from-stone-50 to-orange-50/50 rounded-xl p-6 border border-stone-200 animate-fade-in-up delay-300">
                 <h4 className="font-bold text-stone-800 mb-4 flex items-center gap-2">
                   <Target className="w-5 h-5 text-red-500" />
                   Lifecycle Vulnerability: {result.pest_lifecycle.pest_name}
                 </h4>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {result.pest_lifecycle.stages.map((stage, idx) => (
                      <div key={idx} className="bg-white p-4 rounded-lg shadow-sm border border-stone-100 flex flex-col h-full">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-stone-800">{stage.stage}</span>
                          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-stone-100 text-stone-500 border border-stone-200">
                            Step {idx + 1}
                          </span>
                        </div>
                        <p className="text-xs text-stone-500 mb-3 flex-grow">{stage.description}</p>
                        <div className={`mt-auto text-xs font-bold px-2 py-1.5 rounded border text-center ${getSusceptibilityColor(stage.susceptibility)}`}>
                          Efficacy: {stage.susceptibility}
                        </div>
                      </div>
                    ))}
                 </div>
                 <p className="text-xs text-stone-400 mt-3 text-center">
                   *High Efficacy means this is the best time to apply the pesticide.
                 </p>
              </div>
            )}

            {/* Dosage & Application Grid */}
            <div className="grid md:grid-cols-3 gap-6 animate-fade-in-up delay-400">
               <div className="p-4 border border-blue-100 bg-blue-50 rounded-xl text-center">
                  <Droplets className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-wide">Dosage</p>
                  <p className="text-stone-800 font-medium mt-1">{result.dosage}</p>
               </div>
               <div className="p-4 border border-purple-100 bg-purple-50 rounded-xl text-center">
                  <FlaskConical className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                  <p className="text-xs font-bold text-purple-600 uppercase tracking-wide">Application</p>
                  <p className="text-stone-800 font-medium mt-1">{result.application_method}</p>
               </div>
               <div className="p-4 border border-orange-100 bg-orange-50 rounded-xl text-center">
                  <Clock className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                  <p className="text-xs font-bold text-orange-600 uppercase tracking-wide">Waiting Period</p>
                  <p className="text-stone-800 font-medium mt-1">{result.pre_harvest_interval || 'N/A'}</p>
               </div>
            </div>

            {/* Safety Section */}
            <div className="bg-red-50 border border-red-100 rounded-xl p-6 animate-fade-in-up delay-500">
               <h4 className="font-bold text-red-800 mb-4 flex items-center gap-2">
                 <ShieldAlert className="w-5 h-5" />
                 Safety Precautions
               </h4>
               <ul className="space-y-2">
                 {result.safety_precautions.map((item, idx) => (
                   <li key={idx} className="flex items-start gap-2 text-sm text-red-900">
                     <span className="font-bold text-red-500">•</span> {item}
                   </li>
                 ))}
               </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Search Form
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border-t-4 border-blue-600 animate-fade-in-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
         <h2 className="text-2xl font-bold text-blue-800 flex items-center gap-2">
            <FlaskConical className="w-6 h-6" />
            Find Pesticide Info
         </h2>
         
         <div className="relative min-w-[180px]">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Languages className="h-4 w-4 text-blue-600" />
            </div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as IndianLanguage)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-500 bg-blue-50 text-blue-800 font-medium cursor-pointer"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
         </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Pesticide or Chemical Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              required
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., Neem Oil, Imidacloprid, Urea"
              className="w-full pl-10 pr-12 py-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-lg"
            />
            <button
              type="button"
              onClick={startListening}
              className={`absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full transition-colors ${
                isListening 
                  ? 'bg-red-100 text-red-600 animate-pulse' 
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
          </div>
          <p className="mt-2 text-xs text-gray-500">
            Enter the common name, chemical name, or brand name in your selected language.
          </p>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 rounded-xl font-bold text-lg text-white shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
            isLoading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800'
          }`}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Searching Database...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <Search className="w-5 h-5" />
              Get Details
            </span>
          )}
        </button>
      </form>
    </div>
  );
};

export default PesticideSearch;
