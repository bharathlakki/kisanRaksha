import React, { useState } from 'react';
import { APP_NAME, APP_TAGLINE, LANGUAGES, LANGUAGE_DATA } from '../constants';
import { IndianLanguage } from '../types';
import { Phone, ArrowRight, Lock, Loader2, Wheat, ShieldCheck, Languages as LangIcon, CheckCircle2, UserCheck } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (mobile: string) => Promise<void>;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [language, setLanguage] = useState<IndianLanguage>(IndianLanguage.English);
  const [step, setStep] = useState<'mobile' | 'otp'>('mobile');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const labels = LANGUAGE_DATA[language].loginLabels;

  const handleGetOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobile.length < 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    setIsLoading(true);
    setError('');
    
    // Simulate SMS Trigger
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
    }, 1000);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 4) {
      setError('Please enter the 4-digit code (Use 1234)');
      return;
    }
    
    setIsLoading(true);
    try {
      await onLogin(mobile);
    } catch (err) {
      setError('Login failed. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-emerald-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-emerald-800 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-green-700 rounded-full blur-3xl opacity-20"></div>

      <div className="w-full max-w-md animate-slide-up relative z-10">
        {/* Language Selector */}
        <div className="flex justify-end mb-4">
          <div className="bg-white/10 backdrop-blur-md rounded-full p-1 flex items-center gap-2 border border-white/20">
            <LangIcon className="w-4 h-4 text-emerald-100 ml-2" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as IndianLanguage)}
              className="bg-transparent text-white text-xs font-bold py-1 px-2 pr-6 outline-none cursor-pointer appearance-none"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang} className="text-gray-900">{lang}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-white/20">
          {/* Header */}
          <div className="bg-emerald-50 p-8 text-center border-b border-emerald-100">
             <div className="mx-auto w-16 h-16 bg-emerald-600 rounded-2xl rotate-3 flex items-center justify-center mb-4 shadow-xl">
               <Wheat className="w-8 h-8 text-white -rotate-3" />
             </div>
             <h1 className="text-3xl font-bold text-emerald-900 leading-none">{APP_NAME}</h1>
             <p className="text-emerald-600 font-medium tracking-wide mt-2 text-sm">{APP_TAGLINE}</p>
          </div>

          <div className="p-8">
            {step === 'mobile' ? (
              <form onSubmit={handleGetOtp} className="space-y-6">
                <div className="text-center">
                  <h2 className="text-xl font-bold text-gray-800">{labels.welcomeTitle}</h2>
                  <p className="text-gray-500 text-sm mt-1">{labels.welcomeSubtitle}</p>
                </div>

                <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100/50">
                  <h3 className="font-bold text-emerald-800 text-xs mb-3 flex items-center gap-2 uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5" /> {labels.instructionTitle}
                  </h3>
                  <div className="space-y-2.5">
                    {[labels.instructionStep1, labels.instructionStep2, labels.instructionStep3].map((text, i) => (
                      <div key={i} className="flex items-center gap-3 text-emerald-700 text-xs font-medium">
                        <div className="w-5 h-5 rounded-full bg-emerald-200/50 text-emerald-800 flex items-center justify-center font-bold flex-shrink-0">
                          {i + 1}
                        </div>
                        {text}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-[0.2em]">{labels.mobileLabel}</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-gray-300 group-focus-within:text-emerald-600 transition-colors" />
                    </div>
                    <span className="absolute inset-y-0 left-12 flex items-center text-gray-400 font-bold border-r border-gray-100 pr-3 my-3">
                      +91
                    </span>
                    <input
                      type="tel"
                      value={mobile}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, '');
                        if (val.length <= 10) setMobile(val);
                      }}
                      placeholder="9876543210"
                      className="w-full pl-24 pr-4 py-4 rounded-2xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-emerald-500 outline-none transition-all text-lg font-bold tracking-wider"
                      autoFocus
                    />
                  </div>
                </div>

                {error && <div className="text-red-500 text-xs font-bold bg-red-50 p-3 rounded-xl border border-red-100 text-center animate-fade-in">{error}</div>}

                <button
                  type="submit"
                  disabled={isLoading || mobile.length < 10}
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold text-lg shadow-lg shadow-emerald-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:grayscale transform active:scale-[0.98]"
                >
                  {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <>{labels.getOtpButton} <ArrowRight className="w-5 h-5" /></>}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-6">
                <div className="text-center">
                  <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 rotate-3">
                    <Lock className="w-7 h-7 -rotate-3" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-800">{labels.verifyTitle}</h2>
                  <p className="text-gray-500 text-sm mt-1">
                    {labels.verifySubtitle} <span className="font-bold text-emerald-600">+91 {mobile}</span>
                  </p>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-[0.2em] text-center">{labels.otpLabel}</label>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, '');
                      if (val.length <= 4) setOtp(val);
                    }}
                    placeholder="••••"
                    className="w-full text-center py-4 rounded-2xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-emerald-500 outline-none transition-all text-3xl font-black tracking-[0.5em]"
                    autoFocus
                  />
                  <p className="text-[10px] text-center mt-4 text-gray-400 font-bold uppercase tracking-widest">
                    Demo Code: <span className="text-emerald-600 underline">1 2 3 4</span>
                  </p>
                </div>

                {error && <div className="text-red-500 text-xs font-bold bg-red-50 p-3 rounded-xl border border-red-100 text-center animate-fade-in">{error}</div>}

                <button
                  type="submit"
                  disabled={isLoading || otp.length < 4}
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold text-lg shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 transform active:scale-[0.98]"
                >
                  {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <>{labels.loginButton} <CheckCircle2 className="w-5 h-5" /></>}
                </button>

                <button
                  type="button"
                  onClick={() => { setStep('mobile'); setOtp(''); setError(''); }}
                  className="w-full text-xs text-emerald-600 hover:text-emerald-800 font-bold py-2 transition-colors uppercase tracking-widest"
                >
                  {labels.changeNumber}
                </button>
              </form>
            )}
          </div>
          
          <div className="bg-gray-50 p-6 text-center border-t border-gray-100">
            <div className="flex items-center justify-center gap-2 mb-2">
              <UserCheck className="w-4 h-4 text-emerald-600" />
              <span className="text-[10px] font-black text-emerald-800 uppercase tracking-[0.2em]">Verified Farmer Network</span>
            </div>
            <p className="text-[10px] text-gray-400 font-medium leading-relaxed">Trusted by thousands of Indian farmers for AI-driven crop protection and pest management advice.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;