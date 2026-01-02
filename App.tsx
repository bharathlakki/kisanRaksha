import React, { useState, useEffect } from 'react';
import { APP_NAME, APP_TAGLINE } from './constants';
import LoginScreen from './components/LoginScreen';
import InputForm from './components/InputForm';
import ResultDisplay from './components/ResultDisplay';
import PesticideSearch from './components/PesticideSearch';
import GovernmentSchemes from './components/GovernmentSchemes';
import MarketView from './components/MarketView';
import HistoryView from './components/HistoryView';
import WeatherWidget from './components/WeatherWidget';
import { DiagnosisRequest, DiagnosisResult, LoadingState, PesticideDetails } from './types';
import { processDiagnosis, getPesticideDetails } from './services/geminiService';
import { saveDiagnosis, loginUser } from './services/apiService'; 
import { Wheat, Sprout, FlaskConical, Landmark, TrendingUp, History, LogOut } from 'lucide-react';

const App: React.FC = () => {
  const [user, setUser] = useState<{id: number, mobile: string} | null>(null);
  const [activeTab, setActiveTab] = useState<'diagnose' | 'pesticide' | 'schemes' | 'market' | 'history'>('diagnose');
  const [loadingState, setLoadingState] = useState<LoadingState>({ status: 'idle' });
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [pesticideResult, setPesticideResult] = useState<PesticideDetails | null>(null);

  useEffect(() => {
    // Check for existing session
    const storedUser = localStorage.getItem('kisan_user_data');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = async (mobile: string) => {
    try {
      const userData = await loginUser(mobile);
      setUser(userData);
      localStorage.setItem('kisan_user_data', JSON.stringify(userData));
    } catch (e) {
      console.error("Login failed", e);
      throw e;
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('kisan_user_data');
    setResult(null);
    setPesticideResult(null);
    setActiveTab('diagnose');
  };

  const handleAnalysis = async (request: DiagnosisRequest) => {
    setLoadingState({ status: 'analyzing', message: 'Analyzing crop symptoms...' });
    setResult(null);

    try {
      const data = await processDiagnosis(request);
      
      // Save to History (LocalStorage now)
      let savedId = Date.now();
      if (user) {
         savedId = await saveDiagnosis(user.id, data);
      }
      
      setResult({ ...data, id: savedId, timestamp: new Date().toISOString() });
      setLoadingState({ status: 'complete' });
    } catch (error) {
      console.error(error);
      setLoadingState({ status: 'error', message: 'Failed to connect to the expert system. Please try again.' });
    }
  };

  const handlePesticideSearch = async (name: string, language: string) => {
    setLoadingState({ status: 'analyzing', message: 'Searching pesticide information...' });
    setPesticideResult(null);

    try {
      const data = await getPesticideDetails(name, language);
      setPesticideResult(data);
      setLoadingState({ status: 'complete' });
    } catch (error) {
      console.error(error);
      setLoadingState({ status: 'error', message: 'Could not find details for this pesticide. Try a different name.' });
    }
  };

  const handleHistoryView = (historyItem: DiagnosisResult) => {
    setResult(historyItem);
    setActiveTab('diagnose');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetDiagnosis = () => {
    setResult(null);
    setLoadingState({ status: 'idle' });
  };

  const resetPesticideSearch = () => {
    setPesticideResult(null);
    setLoadingState({ status: 'idle' });
  };
  
  const setLoading = (loading: boolean) => {
     setLoadingState({ status: loading ? 'analyzing' : 'idle' });
  };

  // If not logged in, show Login Screen
  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-stone-100 pb-12">
      {/* Header */}
      <header className="bg-green-800 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-full shadow-md">
              <Wheat className="w-6 h-6 text-green-700" />
            </div>
            <div>
              <h1 className="text-xl font-bold leading-tight">{APP_NAME}</h1>
              <p className="text-green-200 text-xs font-medium hidden sm:block">{APP_TAGLINE}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden md:flex flex-col items-end mr-2">
               <span className="text-xs text-green-300">Logged in as</span>
               <span className="font-mono font-bold text-sm">+91 {user.mobile}</span>
             </div>
             <button 
               onClick={handleLogout}
               className="p-2 bg-green-900 hover:bg-green-700 rounded-lg transition-colors border border-green-700 shadow-sm"
               title="Logout"
             >
               <LogOut className="w-5 h-5 text-green-100" />
             </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 mt-8">
        
        {/* Weather Widget */}
        {!result && !pesticideResult && activeTab !== 'market' && activeTab !== 'history' && (
           <WeatherWidget />
        )}
        
        {/* Navigation Tabs */}
        {!result && !pesticideResult && (
          <div className="flex overflow-x-auto rounded-xl bg-white p-1 shadow-sm border border-gray-200 mb-8 max-w-full mx-auto snap-x scrollbar-hide">
            <button
              onClick={() => setActiveTab('diagnose')}
              className={`flex-1 min-w-[100px] py-3 px-3 rounded-lg text-xs md:text-sm font-bold flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 transition-all whitespace-nowrap snap-center ${
                activeTab === 'diagnose'
                  ? 'bg-green-600 text-white shadow-md'
                  : 'text-gray-500 hover:text-green-600 hover:bg-green-50'
              }`}
            >
              <Sprout className="w-4 h-4 md:w-5 md:h-5" />
              Diagnose
            </button>
            <button
              onClick={() => setActiveTab('pesticide')}
              className={`flex-1 min-w-[100px] py-3 px-3 rounded-lg text-xs md:text-sm font-bold flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 transition-all whitespace-nowrap snap-center ${
                activeTab === 'pesticide'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-500 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              <FlaskConical className="w-4 h-4 md:w-5 md:h-5" />
              Pesticides
            </button>
            <button
              onClick={() => setActiveTab('schemes')}
              className={`flex-1 min-w-[100px] py-3 px-3 rounded-lg text-xs md:text-sm font-bold flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 transition-all whitespace-nowrap snap-center ${
                activeTab === 'schemes'
                  ? 'bg-orange-500 text-white shadow-md'
                  : 'text-gray-500 hover:text-orange-500 hover:bg-orange-50'
              }`}
            >
              <Landmark className="w-4 h-4 md:w-5 md:h-5" />
              Schemes
            </button>
             <button
              onClick={() => setActiveTab('market')}
              className={`flex-1 min-w-[100px] py-3 px-3 rounded-lg text-xs md:text-sm font-bold flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 transition-all whitespace-nowrap snap-center ${
                activeTab === 'market'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-gray-500 hover:text-purple-600 hover:bg-purple-50'
              }`}
            >
              <TrendingUp className="w-4 h-4 md:w-5 md:h-5" />
              Mandi
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex-1 min-w-[100px] py-3 px-3 rounded-lg text-xs md:text-sm font-bold flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 transition-all whitespace-nowrap snap-center ${
                activeTab === 'history'
                  ? 'bg-stone-600 text-white shadow-md'
                  : 'text-gray-500 hover:text-stone-600 hover:bg-stone-50'
              }`}
            >
              <History className="w-4 h-4 md:w-5 md:h-5" />
              Diary
            </button>
          </div>
        )}

        {loadingState.status === 'error' && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded shadow-sm flex justify-between items-start" role="alert">
            <div>
              <p className="font-bold">Error Occurred</p>
              <p>{loadingState.message}</p>
            </div>
            <button 
              onClick={() => setLoadingState({ status: 'idle' })}
              className="text-sm underline hover:text-red-900 font-medium"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* View Logic */}
        <div className="animate-fade-in-up">
          {activeTab === 'diagnose' && (
             !result ? (
              <>
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-green-900 mb-2">Protect Your Harvest</h2>
                  <p className="text-stone-600 max-w-lg mx-auto">
                    Identify pests and diseases instantly. Get expert advice in your local language.
                  </p>
                </div>
                <InputForm 
                  onSubmit={handleAnalysis} 
                  isLoading={loadingState.status !== 'idle' && loadingState.status !== 'error'} 
                />
              </>
            ) : (
              <ResultDisplay result={result} onReset={resetDiagnosis} />
            )
          )}
          
          {activeTab === 'pesticide' && (
             <PesticideSearch 
              onSearch={handlePesticideSearch} 
              isLoading={loadingState.status !== 'idle' && loadingState.status !== 'error'}
              result={pesticideResult}
              onReset={resetPesticideSearch}
            />
          )}

          {activeTab === 'schemes' && (
            <GovernmentSchemes 
               isLoading={loadingState.status !== 'idle'} 
               setLoading={setLoading}
            />
          )}
          
          {activeTab === 'market' && (
            <MarketView
               isLoading={loadingState.status !== 'idle'}
               setLoading={setLoading}
            />
          )}

          {activeTab === 'history' && user && (
            <HistoryView onViewResult={handleHistoryView} userId={user.id} />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 text-center text-stone-500 text-sm pb-8 border-t border-stone-200 pt-8">
        <p>© {new Date().getFullYear()} {APP_NAME}. Supporting Indian Agriculture.</p>
        <p className="text-xs mt-1 opacity-70">Powered by Advanced AI & Cloud Data</p>
      </footer>
    </div>
  );
};

export default App;