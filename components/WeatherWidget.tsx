import React, { useEffect, useState } from 'react';
import { WeatherData } from '../types';
import { getAgriWeather } from '../services/geminiService';
import { CloudSun, Droplets, Wind, ThermometerSun, MapPin, ExternalLink, Loader2, Search, Edit2, MapPinned } from 'lucide-react';

const WeatherWidget: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [inputLocation, setInputLocation] = useState("");

  const fetchWeather = async (query: string) => {
    setLoading(true);
    setError(false);
    try {
      const data = await getAgriWeather(query);
      if (data) {
        setWeather(data);
        setIsEditing(false);
        // Pre-fill input with found location name for next edit
        setInputLocation(data.location); 
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeather(`${position.coords.latitude}, ${position.coords.longitude}`);
        },
        (err) => {
          console.log("Geolocation denied or failed", err);
          // Instead of defaulting to Delhi, let user input
          setLoading(false);
          setIsEditing(true);
        }
      );
    } else {
      setLoading(false);
      setIsEditing(true);
    }
  }, []);

  const handleManualSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputLocation.trim()) {
      fetchWeather(inputLocation);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-4 mb-6 flex items-center justify-center gap-2 text-stone-500 animate-pulse h-32">
        <Loader2 className="w-5 h-5 animate-spin" />
        <span className="text-sm">Fetching agricultural weather...</span>
      </div>
    );
  }

  // State: Error or Manual Input Mode
  if (error || isEditing || !weather) {
    return (
      <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-xl shadow-md border border-sky-100 p-6 mb-8 relative overflow-hidden flex flex-col items-center text-center">
        <div className="absolute -right-6 -top-6 text-sky-100 opacity-50">
          <CloudSun className="w-32 h-32" />
        </div>
        
        <div className="relative z-10 w-full max-w-md">
           <div className="mb-4">
             <h3 className="text-sky-900 font-bold text-lg flex items-center justify-center gap-2">
               <MapPinned className="w-5 h-5 text-sky-600" />
               Local Farming Weather
             </h3>
             <p className="text-sm text-sky-700 opacity-80">
               {error ? "Could not find weather for that location." : "Enter your Village, District, or City"}
             </p>
           </div>

           <form onSubmit={handleManualSearch} className="flex gap-2">
             <div className="relative flex-1">
               <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
               <input 
                 type="text" 
                 value={inputLocation}
                 onChange={(e) => setInputLocation(e.target.value)}
                 placeholder="e.g. Nashik, Guntur, Punjab"
                 className="w-full pl-9 pr-4 py-2 rounded-lg border border-sky-200 focus:ring-2 focus:ring-sky-500 outline-none text-stone-800"
                 autoFocus
               />
             </div>
             <button 
               type="submit"
               disabled={!inputLocation.trim()}
               className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
             >
               <Search className="w-4 h-4" />
               Check
             </button>
           </form>
           {error && (
             <button onClick={() => setError(false)} className="mt-2 text-xs text-red-500 underline">
               Try again
             </button>
           )}
        </div>
      </div>
    );
  }

  // State: Display Weather
  return (
    <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-xl shadow-md border border-sky-100 p-5 mb-8 relative overflow-hidden animate-fade-in">
      {/* Background Decor */}
      <div className="absolute -right-6 -top-6 text-sky-100 opacity-50">
        <CloudSun className="w-32 h-32" />
      </div>

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-start gap-2 group cursor-pointer" onClick={() => setIsEditing(true)} title="Change Location">
            <div>
              <h3 className="text-sky-900 font-bold flex items-center gap-1.5 text-lg group-hover:underline decoration-dotted underline-offset-4">
                <MapPin className="w-4 h-4 text-sky-600" />
                {weather.location}
              </h3>
              <p className="text-sky-700 text-xs font-medium uppercase tracking-wide opacity-80">{weather.condition}</p>
            </div>
            <Edit2 className="w-3 h-3 text-sky-400 opacity-0 group-hover:opacity-100 transition-opacity mt-1.5" />
          </div>
          
          {weather.sourceUrl && (
            <a 
              href={weather.sourceUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[10px] text-sky-400 flex items-center gap-1 hover:underline"
            >
              Source <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-6 mb-4">
          <div className="flex items-center gap-2">
            <ThermometerSun className="w-8 h-8 text-orange-500" />
            <span className="text-3xl font-bold text-stone-800">{weather.temperature}</span>
          </div>
          
          <div className="space-y-1 min-w-[120px]">
            <div className="flex items-center gap-2 text-sm text-stone-600">
              <Droplets className="w-4 h-4 text-blue-500" />
              <span>Humidity: <strong>{weather.humidity}</strong></span>
            </div>
            <div className="flex items-center gap-2 text-sm text-stone-600">
              <Wind className="w-4 h-4 text-gray-500" />
              <span>Wind: <strong>{weather.wind_speed}</strong></span>
            </div>
          </div>
        </div>

        <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-sky-100 flex gap-3 items-start">
           <div className="bg-green-100 p-1.5 rounded-full mt-0.5 flex-shrink-0">
             <CloudSun className="w-4 h-4 text-green-700" />
           </div>
           <div>
             <span className="text-xs font-bold text-green-800 uppercase block mb-0.5">Farming Advisory</span>
             <p className="text-sm text-stone-700 leading-snug">{weather.agricultural_tip}</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;