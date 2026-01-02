import React, { useState } from 'react';
import { DiagnosisResult } from '../types';
import { ShieldCheck, AlertTriangle, Leaf, FlaskConical, AlertCircle, CheckCircle2, Droplets, ImageIcon, Star, Send, Phone, UserCheck, ThumbsUp, Volume2, StopCircle, Sprout } from 'lucide-react';
import LiveExpertCall from './LiveExpertCall';

interface ResultDisplayProps {
  result: DiagnosisResult;
  onReset: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onReset }) => {
  const { data, images, farmerName } = result;
  // Initialize with the first image if available
  const [activeImage, setActiveImage] = useState<string | null>(images.length > 0 ? images[0] : null);
  
  // Feedback State
  const [diagnosisRating, setDiagnosisRating] = useState<number>(0);
  const [remedyRating, setRemedyRating] = useState<number>(0);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  
  // Expert Call State
  const [showExpertCall, setShowExpertCall] = useState(false);

  // Text to Speech State
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSpeak = () => {
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        return;
      }

      const textToSpeak = `
        Diagnosis for ${farmerName || 'Farmer'}.
        ${data.identified_crop ? 'Crop identified as ' + data.identified_crop : ''}.
        Issue identified is ${data.issue_name}.
        ${data.description}.
        Chemical Remedies: ${data.chemical_remedies.map(r => r.name + ', ' + r.usage_instructions).join('. ')}.
        Organic Remedies: ${data.organic_remedies.map(r => r.name).join('. ')}.
      `;

      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      // Attempt to set a native voice if possible, otherwise defaults to EN/Locale
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Text-to-Speech not supported in this browser.");
    }
  };

  const handleFeedbackSubmit = () => {
    if (diagnosisRating > 0 && remedyRating > 0) {
      // Create feedback object
      const feedbackData = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        issueName: data.issue_name,
        cropSymptoms: data.symptoms_list,
        ratings: {
          diagnosisAccuracy: diagnosisRating,
          remedyUsefulness: remedyRating
        }
      };

      // Save to localStorage
      try {
        const existingFeedback = JSON.parse(localStorage.getItem('kisan_user_feedback') || '[]');
        const updatedFeedback = [...existingFeedback, feedbackData];
        localStorage.setItem('kisan_user_feedback', JSON.stringify(updatedFeedback));
      } catch (e) {
        console.error("Error saving feedback:", e);
      }

      setFeedbackSubmitted(true);
    }
  };

  // Helper to render stars
  const renderStars = (currentRating: number, setRating: (r: number) => void) => (
    <div className="flex items-center justify-center gap-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => setRating(star)}
          className="focus:outline-none transform transition-transform hover:scale-110 active:scale-95 p-1"
          aria-label={`Rate ${star} stars`}
        >
          <Star 
            className={`w-6 h-6 md:w-8 md:h-8 ${star <= currentRating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
          />
        </button>
      ))}
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Show Expert Call Modal if active */}
      {showExpertCall && (
        <LiveExpertCall 
          onClose={() => setShowExpertCall(false)} 
          contextData={`Issue: ${data.issue_name}. Symptoms: ${data.symptoms_list.join(', ')}.`}
        />
      )}
      
      {/* 1. Header & Image Section */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        
        {/* Agent Info Banner */}
        {farmerName && (
          <div className="bg-orange-100 px-6 py-2 text-orange-800 text-sm font-bold border-b border-orange-200 flex items-center justify-between">
            <span>👤 Report for: {farmerName}</span>
            <span className="text-xs uppercase tracking-wider opacity-70">Agent Mode</span>
          </div>
        )}

        <div className="relative group">
          {activeImage ? (
            <div className="aspect-video w-full bg-gray-100">
              <img 
                src={activeImage} 
                alt={data.issue_name} 
                className="w-full h-full object-cover transition-opacity duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            </div>
          ) : (
             <div className="h-48 md:h-64 bg-green-800 w-full relative">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="absolute inset-0 flex items-center justify-center text-green-200/30">
                  <Leaf className="w-16 h-16" />
                </div>
             </div>
          )}
          
          <div className="absolute bottom-0 left-0 p-6 text-white w-full">
             {/* Detected Crop Badge */}
             {data.identified_crop && (
               <div className="inline-flex items-center gap-1.5 bg-green-500/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white mb-2 shadow-sm border border-white/20">
                 <Sprout className="w-3 h-3" />
                 Identified: {data.identified_crop}
               </div>
             )}

             <div className="flex items-center justify-between mb-2">
                <h2 className="text-3xl font-bold shadow-sm">{data.issue_name}</h2>
                <div className="flex gap-2">
                  <button 
                    onClick={handleSpeak}
                    className={`bg-white/20 hover:bg-white/30 backdrop-blur-md p-2 rounded-full transition-all ${isSpeaking ? 'text-red-300 animate-pulse' : 'text-white'}`}
                    title="Read Aloud for Farmer"
                  >
                    {isSpeaking ? <StopCircle className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                  </button>
                  {images.length > 1 && (
                    <span className="bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 border border-white/20 h-10">
                      <ImageIcon className="w-3 h-3" />
                      {images.indexOf(activeImage!) + 1} / {images.length}
                    </span>
                  )}
                </div>
             </div>
            <p className="text-green-100 text-lg opacity-90 line-clamp-2">{data.description}</p>
          </div>
        </div>

        {/* Gallery Thumbnails */}
        {images.length > 1 && (
          <div className="flex gap-3 p-4 overflow-x-auto bg-stone-50 border-b border-gray-100 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`relative w-24 h-16 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                  activeImage === img 
                    ? 'border-green-600 shadow-md ring-2 ring-green-100 ring-offset-1' 
                    : 'border-transparent opacity-60 hover:opacity-100 hover:border-gray-300'
                }`}
              >
                <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                {activeImage === img && (
                  <div className="absolute inset-0 bg-green-500/10"></div>
                )}
              </button>
            ))}
          </div>
        )}

        {/* Symptoms List */}
        <div className="p-6 bg-orange-50 border-b border-orange-100">
          <h3 className="text-lg font-bold text-orange-800 mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Symptoms Detected
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {data.symptoms_list.map((symptom, idx) => (
              <li key={idx} className="flex items-start gap-2 text-stone-700">
                <span className="mt-1.5 w-1.5 h-1.5 bg-orange-400 rounded-full flex-shrink-0"></span>
                {symptom}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 2. Remedies Section - Grid Layout */}
      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Chemical Remedies */}
        <div className="bg-white rounded-2xl shadow-lg border-t-4 border-red-500 overflow-hidden">
          <div className="bg-red-50 px-6 py-4 border-b border-red-100 flex items-center justify-between">
            <h3 className="text-xl font-bold text-red-800 flex items-center gap-2">
              <FlaskConical className="w-6 h-6" />
              Chemical Control
            </h3>
            <span className="text-xs bg-white text-red-600 px-2 py-1 rounded font-bold uppercase tracking-wider">Fast Action</span>
          </div>
          <div className="p-6 space-y-4">
            {data.chemical_remedies.map((remedy, idx) => (
              <div key={idx} className="bg-stone-50 rounded-xl p-4 border border-stone-200">
                <h4 className="font-bold text-stone-900 text-lg mb-1">{remedy.name}</h4>
                <div className="flex items-start gap-2 text-stone-600 text-sm mt-2">
                   <Droplets className="w-4 h-4 mt-0.5 text-blue-500 flex-shrink-0" />
                   <p>{remedy.usage_instructions}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Organic Remedies */}
        <div className="bg-white rounded-2xl shadow-lg border-t-4 border-green-500 overflow-hidden">
          <div className="bg-green-50 px-6 py-4 border-b border-green-100 flex items-center justify-between">
            <h3 className="text-xl font-bold text-green-800 flex items-center gap-2">
              <Leaf className="w-6 h-6" />
              Organic Methods
            </h3>
            <span className="text-xs bg-white text-green-600 px-2 py-1 rounded font-bold uppercase tracking-wider">Eco-Friendly</span>
          </div>
          <div className="p-6 space-y-4">
            {data.organic_remedies.map((remedy, idx) => (
              <div key={idx} className="bg-stone-50 rounded-xl p-4 border border-stone-200">
                <h4 className="font-bold text-stone-900 text-lg mb-1">{remedy.name}</h4>
                <div className="flex items-start gap-2 text-stone-600 text-sm mt-2">
                   <CheckCircle2 className="w-4 h-4 mt-0.5 text-green-500 flex-shrink-0" />
                   <p>{remedy.usage_instructions}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* 2.5 Expert Consultation CTA */}
      <div className="bg-indigo-900 rounded-2xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <UserCheck className="w-48 h-48" />
        </div>
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
            <UserCheck className="w-6 h-6 text-indigo-300" />
            Still Unsure? Talk to an Expert
          </h3>
          <p className="text-indigo-200 mb-6 max-w-xl">
            Get a live consultation with our agricultural specialist. Show your crop via video call and get real-time advice.
          </p>
          <button 
            onClick={() => setShowExpertCall(true)}
            className="bg-white text-indigo-900 hover:bg-indigo-50 px-6 py-3 rounded-xl font-bold transition-colors flex items-center gap-2 shadow-lg"
          >
            <Phone className="w-5 h-5" />
            Connect via Video Call
          </button>
        </div>
      </div>

      {/* 3. Safety & Prevention */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 md:p-8">
         <div className="grid md:grid-cols-2 gap-8">
            <div>
               <h4 className="font-bold text-stone-800 mb-4 flex items-center gap-2">
                 <ShieldCheck className="w-5 h-5 text-blue-600" />
                 Safety Precautions
               </h4>
               <ul className="space-y-2">
                 {data.safety_precautions.map((item, idx) => (
                   <li key={idx} className="flex items-start gap-2 text-sm text-stone-600">
                     <span className="text-blue-500 font-bold">•</span> {item}
                   </li>
                 ))}
               </ul>
            </div>
            <div>
               <h4 className="font-bold text-stone-800 mb-4 flex items-center gap-2">
                 <ShieldCheck className="w-5 h-5 text-green-600" />
                 Prevention
               </h4>
               <ul className="space-y-2">
                 {data.preventative_measures.map((item, idx) => (
                   <li key={idx} className="flex items-start gap-2 text-sm text-stone-600">
                     <span className="text-green-500 font-bold">•</span> {item}
                   </li>
                 ))}
               </ul>
            </div>
         </div>
         
         {/* Disclaimer Footer */}
         <div className="mt-8 pt-4 border-t border-gray-100 flex items-start gap-3 bg-red-50 p-4 rounded-lg">
           <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0" />
           <p className="text-xs text-red-800 leading-relaxed">
             <strong>Disclaimer:</strong> The pesticides and remedies suggested are based on general agricultural data generated by AI. 
             Dosage and effectiveness may vary based on local conditions. Always consult a certified agricultural officer before applying chemicals. 
             Wear protective gear (Mask, Gloves) while spraying.
           </p>
         </div>
      </div>

      {/* 4. Feedback Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 md:p-8 text-center border border-blue-100 shadow-sm">
        {!feedbackSubmitted ? (
          <div className="space-y-6">
            <div className="flex items-center justify-center gap-2 text-blue-900 mb-2">
                <ThumbsUp className="w-5 h-5" />
                <h4 className="font-bold text-lg">Help us improve KisanRaksha</h4>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
                <div className="bg-white/50 p-4 rounded-xl border border-blue-100">
                    <p className="text-sm font-semibold text-blue-800 mb-3">How accurate was the diagnosis?</p>
                    {renderStars(diagnosisRating, setDiagnosisRating)}
                </div>
                
                <div className="bg-white/50 p-4 rounded-xl border border-blue-100">
                    <p className="text-sm font-semibold text-blue-800 mb-3">Were the remedies useful?</p>
                    {renderStars(remedyRating, setRemedyRating)}
                </div>
            </div>

            {diagnosisRating > 0 && remedyRating > 0 && (
              <button 
                onClick={handleFeedbackSubmit}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-sm transition-all shadow-md flex items-center gap-2 mx-auto animate-fade-in-up"
              >
                <Send className="w-4 h-4" />
                Submit Feedback
              </button>
            )}
          </div>
        ) : (
          <div className="py-6 animate-fade-in">
             <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
               <CheckCircle2 className="w-8 h-8" />
             </div>
             <h4 className="font-bold text-green-800 text-xl mb-2">Thank you, Kisan Friend!</h4>
             <p className="text-green-600 max-w-md mx-auto">
                Your feedback has been saved locally and helps the AI learn better crop protection strategies for your region.
             </p>
          </div>
        )}
      </div>

      <button
        onClick={onReset}
        className="w-full py-4 bg-gray-900 hover:bg-black text-white rounded-xl font-bold text-lg shadow-xl transition-all flex items-center justify-center gap-2"
      >
        <ShieldCheck className="w-5 h-5" />
        Check Another Crop
      </button>
    </div>
  );
};

export default ResultDisplay;