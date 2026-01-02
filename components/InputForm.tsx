import React, { useState, useEffect, useRef } from 'react';
import { DiagnosisRequest, IndianLanguage } from '../types';
import { LANGUAGES, LANGUAGE_DATA } from '../constants';
import { Sprout, MapPin, AlertCircle, Languages, Search, Mic, MicOff, Camera, Image as ImageIcon, X, User, Sparkles } from 'lucide-react';

interface InputFormProps {
  onSubmit: (data: DiagnosisRequest) => void;
  isLoading: boolean;
}

// Extend Window interface for WebkitSpeechRecognition
declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [language, setLanguage] = useState<IndianLanguage>(IndianLanguage.English);
  const [farmerName, setFarmerName] = useState('');
  const [cropName, setCropName] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [location, setLocation] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // State for speech recognition
  const [isListening, setIsListening] = useState<{ field: 'crop' | 'symptoms' | 'location' | null }>({ field: null });
  const recognitionRef = useRef<any>(null);

  // Get current labels based on selected language
  const currentLabels = LANGUAGE_DATA[language].labels;

  const startListening = (field: 'crop' | 'symptoms' | 'location') => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    // Stop if already listening
    if (isListening.field) {
      recognitionRef.current?.stop();
      setIsListening({ field: null });
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;

    recognition.lang = LANGUAGE_DATA[language].code;
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening({ field });
    };

    recognition.onend = () => {
      setIsListening({ field: null });
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      if (field === 'crop') setCropName(transcript);
      if (field === 'symptoms') setSymptoms(prev => prev ? `${prev} ${transcript}` : transcript);
      if (field === 'location') setLocation(transcript);
    };

    recognition.start();
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation: Require Crop Name OR Image
    if (!cropName && !selectedImage) {
      alert("Please enter a crop name OR upload an image to auto-detect.");
      return;
    }

    onSubmit({ 
      farmerName: farmerName || undefined,
      cropName, 
      symptoms, 
      location, 
      language,
      image: selectedImage || undefined 
    });
  };

  const MicButton = ({ field, active }: { field: 'crop' | 'symptoms' | 'location', active: boolean }) => (
    <button
      type="button"
      onClick={() => startListening(field)}
      className={`absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full transition-colors ${
        active 
          ? 'bg-red-100 text-red-600 animate-pulse' 
          : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
      }`}
      title={currentLabels.voiceInput}
    >
      {active ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
    </button>
  );

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border-t-4 border-green-600">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
         <h2 className="text-2xl font-bold text-green-800 flex items-center gap-2">
            <Sprout className="w-6 h-6" />
            {currentLabels.formTitle}
         </h2>
         
         <div className="relative min-w-[180px]">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Languages className="h-4 w-4 text-green-600" />
            </div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as IndianLanguage)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-green-200 focus:ring-2 focus:ring-green-500 bg-green-50 text-green-800 font-medium cursor-pointer"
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
        {/* Agent Mode: Farmer Name */}
        <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
          <label className="block text-xs font-bold text-orange-800 mb-2 uppercase tracking-wide">
             Agent / Kisan Mitra Mode
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-orange-400" />
            </div>
            <input
              type="text"
              value={farmerName}
              onChange={(e) => setFarmerName(e.target.value)}
              placeholder="Enter Farmer's Name (Optional)"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-orange-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors bg-white"
            />
          </div>
          <p className="text-[10px] text-orange-600 mt-1.5 ml-1">
             Enter name if you are checking for another farmer.
          </p>
        </div>

        {/* Crop Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            {currentLabels.cropNameLabel}
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Sprout className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              // NOT REQUIRED if image is present
              required={!selectedImage}
              value={cropName}
              onChange={(e) => setCropName(e.target.value)}
              placeholder={selectedImage ? "Auto-detect from image..." : currentLabels.cropNamePlaceholder}
              className={`w-full pl-10 pr-12 py-3 rounded-lg border focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors ${selectedImage && !cropName ? 'bg-blue-50 border-blue-200' : 'border-gray-300'}`}
            />
            {selectedImage && !cropName && (
               <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-xs text-blue-600 font-bold bg-blue-100 px-2 py-1 rounded-full">
                 <Sparkles className="w-3 h-3" /> Auto
               </div>
            )}
            {!selectedImage && <MicButton field="crop" active={isListening.field === 'crop'} />}
          </div>
          {selectedImage && !cropName && (
            <p className="text-xs text-blue-600 mt-1.5 ml-1">
              * Leave empty to let AI identify the crop from the photo.
            </p>
          )}
        </div>

        {/* Symptoms */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            {currentLabels.symptomsLabel}
          </label>
          <div className="relative">
            <textarea
              required
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder={currentLabels.symptomsPlaceholder}
              rows={4}
              className="w-full pl-4 pr-12 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
            />
            <MicButton field="symptoms" active={isListening.field === 'symptoms'} />
          </div>
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Upload Photo (Recommended)
          </label>
          
          {!selectedImage ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-green-500 hover:bg-green-50 transition-colors text-gray-500"
            >
              <div className="bg-gray-100 p-3 rounded-full mb-3 group-hover:bg-white transition-colors">
                <Camera className="w-6 h-6 text-gray-400 group-hover:text-green-600" />
              </div>
              <p className="text-sm font-medium">Click to upload or take a photo</p>
              <p className="text-xs text-gray-400 mt-1">AI can identify crop & disease automatically</p>
            </div>
          ) : (
            <div className="relative w-full h-48 bg-gray-100 rounded-xl overflow-hidden border border-gray-200">
               <img src={selectedImage} alt="Crop preview" className="w-full h-full object-contain" />
               <button 
                type="button"
                onClick={removeImage}
                className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full hover:bg-red-600 transition-colors"
               >
                 <X className="w-4 h-4" />
               </button>
               {!cropName && (
                  <div className="absolute bottom-0 left-0 right-0 bg-blue-600/90 text-white text-center text-xs py-1">
                    Ready to Auto-Detect Crop
                  </div>
               )}
            </div>
          )}
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={handleImageUpload}
          />
        </div>

        {/* Location (Optional) */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            {currentLabels.locationLabel}
          </label>
          <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MapPin className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder={currentLabels.locationPlaceholder}
              className="w-full pl-10 pr-12 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
            />
            <MicButton field="location" active={isListening.field === 'location'} />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 rounded-xl font-bold text-lg text-white shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
            isLoading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800'
          }`}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {currentLabels.consultingButton}
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <Search className="w-5 h-5" />
              {currentLabels.submitButton}
            </span>
          )}
        </button>
      </form>
    </div>
  );
};

export default InputForm;