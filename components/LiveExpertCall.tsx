import React, { useEffect, useRef, useState } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from "@google/genai";
import { X, Mic, MicOff, Video, VideoOff, PhoneOff, User, Loader2, MessageSquare, Signal } from 'lucide-react';

// Ensure Window interface includes webkitAudioContext
declare global {
  interface Window {
    webkitAudioContext: typeof AudioContext;
  }
}

interface LiveExpertCallProps {
  onClose: () => void;
  contextData?: string; // Information about the current diagnosis to prep the expert
  expertAvatar?: string;
}

interface TranscriptItem {
  role: 'user' | 'model';
  text: string;
}

const LiveExpertCall: React.FC<LiveExpertCallProps> = ({ onClose, contextData, expertAvatar }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [status, setStatus] = useState("Initializing...");
  const [error, setError] = useState<string | null>(null);
  
  // Transcript State
  const [transcripts, setTranscripts] = useState<TranscriptItem[]>([]);
  const [showTranscript, setShowTranscript] = useState(false);

  // Audio Activity for visualizer
  const [audioLevel, setAudioLevel] = useState(0);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const sessionRef = useRef<any>(null); // Keep track of the session
  
  // Refs for audio processing
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  // Refs for transcription accumulation
  const currentInputRef = useRef('');
  const currentOutputRef = useRef('');
  const transcriptsRef = useRef<HTMLDivElement>(null);
  
  // Default Avatar (Professional Icon or Image)
  const DEFAULT_AVATAR = "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&h=256&q=80";

  // Auto-scroll transcript
  useEffect(() => {
    if (transcriptsRef.current) {
      transcriptsRef.current.scrollTop = transcriptsRef.current.scrollHeight;
    }
  }, [transcripts, showTranscript]);

  useEffect(() => {
    let mounted = true;

    const startCall = async () => {
      try {
        setStatus("Requesting permissions...");
        const stream = await navigator.mediaDevices.getUserMedia({ 
          audio: true, 
          video: { width: 640, height: 480 } // Lower res for performance
        });
        
        streamRef.current = stream;
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }

        setStatus("Connecting to Expert...");
        
        // Initialize Gemini Live
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        const audioContext = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 24000 });
        audioContextRef.current = audioContext;
        
        // Input Audio Handling (Microphone -> API)
        const inputAudioContext = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 16000 });
        const inputSource = inputAudioContext.createMediaStreamSource(stream);
        // Using ScriptProcessor as per documentation example (simpler than Worklet for single file)
        const scriptProcessor = inputAudioContext.createScriptProcessor(4096, 1, 1);
        
        scriptProcessor.onaudioprocess = (e) => {
          if (!sessionRef.current || isMuted) return;
          
          const inputData = e.inputBuffer.getChannelData(0);
          const pcmBlob = createBlob(inputData);
          
          sessionRef.current.sendRealtimeInput({ media: pcmBlob });
        };
        
        inputSource.connect(scriptProcessor);
        scriptProcessor.connect(inputAudioContext.destination);

        // Connect Session
        const sessionPromise = ai.live.connect({
          model: 'gemini-2.5-flash-native-audio-preview-09-2025',
          config: {
            responseModalities: [Modality.AUDIO],
            inputAudioTranscription: {}, // Enable input transcription
            outputAudioTranscription: {}, // Enable output transcription
            systemInstruction: `You are an expert agricultural consultant for Indian farmers. 
            Speak simply, kindly, and clearly. 
            The user might show you their crops via video.
            Current Context: ${contextData || "The user needs help with their crop."}
            If the user asks who you are, say you are the KisanRaksha Senior Agronomist.`,
            speechConfig: {
              voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
            },
          },
          callbacks: {
            onopen: () => {
              if (mounted) {
                setIsConnected(true);
                setStatus("Connected");
              }
            },
            onmessage: async (message: LiveServerMessage) => {
              const serverContent = message.serverContent;

              // Handle Transcription
              if (serverContent?.inputTranscription?.text) {
                currentInputRef.current += serverContent.inputTranscription.text;
              }
              if (serverContent?.outputTranscription?.text) {
                currentOutputRef.current += serverContent.outputTranscription.text;
              }
              
              // Commit transcript on turn complete
              if (serverContent?.turnComplete) {
                const userText = currentInputRef.current.trim();
                const modelText = currentOutputRef.current.trim();
                
                if (userText || modelText) {
                   setTranscripts(prev => {
                      const newItems: TranscriptItem[] = [];
                      if (userText) newItems.push({role: 'user', text: userText});
                      if (modelText) newItems.push({role: 'model', text: modelText});
                      return [...prev, ...newItems];
                   });
                   currentInputRef.current = '';
                   currentOutputRef.current = '';
                }
              }

              // Handle Audio Output
              const base64Audio = serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
              if (base64Audio && audioContextRef.current) {
                const ctx = audioContextRef.current;
                nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
                
                try {
                   const audioBuffer = await decodeAudioData(
                    decode(base64Audio),
                    ctx,
                    24000,
                    1
                  );
                  
                  // Simple visualizer simulation
                  const rawData = audioBuffer.getChannelData(0);
                  let sum = 0;
                  for(let i=0; i<rawData.length; i+=100) sum += Math.abs(rawData[i]);
                  const avg = sum / (rawData.length / 100);
                  setAudioLevel(Math.min(avg * 5, 1)); // Normalize roughly

                  const source = ctx.createBufferSource();
                  source.buffer = audioBuffer;
                  source.connect(ctx.destination);
                  
                  source.addEventListener('ended', () => {
                    sourcesRef.current.delete(source);
                    setAudioLevel(0);
                  });
                  
                  source.start(nextStartTimeRef.current);
                  nextStartTimeRef.current += audioBuffer.duration;
                  sourcesRef.current.add(source);
                } catch (err) {
                  console.error("Audio decode error", err);
                }
              }

              // Handle Interruption
              if (serverContent?.interrupted) {
                sourcesRef.current.forEach(source => source.stop());
                sourcesRef.current.clear();
                nextStartTimeRef.current = 0;
                setAudioLevel(0);
              }
            },
            onclose: () => {
              if (mounted) setStatus("Disconnected");
            },
            onerror: (err) => {
              console.error(err);
              if (mounted) setError("Connection Error");
            }
          }
        });
        
        // Wait for session to be established
        const session = await sessionPromise;
        sessionRef.current = session;
        
        // Start Video Frame Loop
        const sendVideoFrame = () => {
          if (!mounted || !sessionRef.current || !videoRef.current || !canvasRef.current || isVideoOff) return;
          
          const canvas = canvasRef.current;
          const ctx = canvas.getContext('2d');
          const video = videoRef.current;
          
          if (video.readyState === video.HAVE_ENOUGH_DATA && ctx) {
             canvas.width = video.videoWidth / 2; // Downscale for bandwidth
             canvas.height = video.videoHeight / 2;
             ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
             
             const base64 = canvas.toDataURL('image/jpeg', 0.5).split(',')[1];
             // Ensure we are using the resolved session
             sessionRef.current.sendRealtimeInput({
                media: { mimeType: 'image/jpeg', data: base64 }
             });
          }
          
          setTimeout(sendVideoFrame, 1000); // 1 FPS to save bandwidth/tokens
        };
        
        sendVideoFrame();

      } catch (err) {
        console.error("Setup error:", err);
        setError("Could not access camera/microphone or connect.");
      }
    };

    startCall();

    return () => {
      mounted = false;
      // Cleanup
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [contextData]); 

  // Toggle handlers
  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (streamRef.current) {
      streamRef.current.getAudioTracks().forEach(track => track.enabled = !isMuted); // Logic inverted: track.enabled = !isMuted
    }
  };
  
  const toggleVideo = () => {
    setIsVideoOff(!isVideoOff);
    if (streamRef.current) {
      streamRef.current.getVideoTracks().forEach(track => track.enabled = !isVideoOff); // Logic inverted
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center animate-fade-in">
      {/* Main Video Area */}
      <div className="relative w-full h-full max-w-5xl max-h-[85vh] bg-stone-900 rounded-none md:rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center">
        
        {/* Remote Expert Display (Background) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-stone-800 to-stone-900">
           
           {/* Expert Avatar */}
           <div className="relative mb-6">
             <div className={`w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-4 ${isConnected ? 'border-green-500' : 'border-stone-600'} shadow-2xl relative z-10 bg-stone-800 transition-all duration-300`}>
               <img 
                 src={expertAvatar || DEFAULT_AVATAR} 
                 alt="Expert Avatar" 
                 className="w-full h-full object-cover"
                 onError={(e) => {
                   // Fallback to Icon if image fails
                   e.currentTarget.style.display = 'none';
                   e.currentTarget.parentElement?.classList.add('flex', 'items-center', 'justify-center');
                 }}
               />
               {/* Fallback Icon visible if img hidden */}
               <div className="hidden w-full h-full items-center justify-center bg-stone-700 absolute inset-0 -z-10">
                 <User className="w-20 h-20 text-stone-400" />
               </div>
             </div>
             
             {/* Speaking Visualizer Ring */}
             {audioLevel > 0 && (
                <div 
                  className="absolute inset-0 rounded-full border-4 border-green-400 opacity-50 transition-all duration-100"
                  style={{ transform: `scale(${1 + audioLevel * 0.3})` }}
                ></div>
             )}
             
             {/* Connecting Pulse */}
             {!isConnected && !error && (
               <div className="absolute inset-0 rounded-full border-4 border-yellow-500/30 animate-ping"></div>
             )}
           </div>

           <h3 className="text-2xl font-bold text-white tracking-tight">Agricultural Specialist</h3>
           
           <div className="flex items-center gap-2 mt-3">
             <span className={`flex h-3 w-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-yellow-500 animate-pulse'}`}></span>
             <p className="text-sm font-medium text-stone-300">{status}</p>
           </div>
           
           {/* Audio Waveform Visualization (Simple CSS) */}
           {isConnected && (
             <div className="flex items-center gap-1 mt-6 h-8">
               {[...Array(5)].map((_, i) => (
                  <div 
                    key={i} 
                    className="w-1.5 bg-green-500 rounded-full transition-all duration-75"
                    style={{ 
                      height: audioLevel > 0.1 ? `${Math.random() * 24 + 8}px` : '4px',
                      opacity: audioLevel > 0.1 ? 1 : 0.3
                    }}
                  ></div>
               ))}
             </div>
           )}
        </div>

        {/* User Video (Self View) - Picture in Picture */}
        <div className={`absolute transition-all duration-300 ${isConnected ? 'bottom-4 right-4 w-32 h-44 md:bottom-8 md:right-8 md:w-48 md:h-64 border-2 border-white/20 shadow-2xl rounded-xl bg-black z-20 overflow-hidden' : 'inset-0 z-30'}`}>
          <video 
            ref={videoRef} 
            autoPlay 
            muted 
            playsInline 
            className={`w-full h-full object-cover transform scale-x-[-1] ${isVideoOff ? 'hidden' : ''}`} 
          />
          {isVideoOff && (
            <div className="w-full h-full flex flex-col items-center justify-center bg-stone-800 text-stone-500">
              <VideoOff className="w-8 h-8 mb-2" />
              <span className="text-xs">Camera Off</span>
            </div>
          )}
          
          {/* Pre-connection Overlay on User Video */}
          {!isConnected && !error && (
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white backdrop-blur-sm">
              <Loader2 className="w-10 h-10 animate-spin mb-3 text-green-500" />
              <span className="text-base font-medium">{status}</span>
            </div>
          )}
          
          {/* Label for User Video */}
          {isConnected && (
            <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/50 text-white text-[10px] rounded backdrop-blur-md">
              You
            </div>
          )}
        </div>

        {/* Live Transcript Overlay */}
        {showTranscript && (
          <div className="absolute top-4 left-4 bottom-24 w-72 md:w-80 bg-black/80 backdrop-blur-md rounded-xl border border-white/10 flex flex-col overflow-hidden z-20 animate-fade-in-left shadow-2xl">
            <div className="p-3 border-b border-white/10 flex justify-between items-center bg-white/5">
              <h3 className="text-white text-sm font-bold flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-green-400" />
                Live Transcript
              </h3>
              <button onClick={() => setShowTranscript(false)} className="text-white/50 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div ref={transcriptsRef} className="flex-1 overflow-y-auto p-3 space-y-3 scroll-smooth">
              {transcripts.length === 0 && (
                <div className="flex h-full items-center justify-center text-white/30 text-xs italic text-center p-4">
                  Conversation will appear here...<br/>Start speaking!
                </div>
              )}
              {transcripts.map((t, i) => (
                <div key={i} className={`flex flex-col ${t.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[85%] px-3 py-2 rounded-lg text-sm shadow-sm ${
                    t.role === 'user' 
                      ? 'bg-blue-600 text-white rounded-br-none' 
                      : 'bg-stone-700 text-stone-200 rounded-bl-none'
                  }`}>
                    {t.text}
                  </div>
                  <span className="text-[10px] text-white/30 mt-1 px-1 capitalize">{t.role === 'model' ? 'Expert' : 'You'}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Hidden Canvas for Frame Capture */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Error State */}
        {error && (
           <div className="absolute inset-0 z-40 bg-black/90 flex items-center justify-center backdrop-blur-sm">
             <div className="bg-white p-6 rounded-xl max-w-sm text-center shadow-xl">
               <div className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Signal className="w-6 h-6" />
               </div>
               <h3 className="font-bold text-gray-900 text-lg mb-2">Connection Failed</h3>
               <p className="text-gray-600 text-sm mb-6">{error}</p>
               <button onClick={onClose} className="w-full px-4 py-3 bg-gray-900 hover:bg-black text-white rounded-lg text-sm font-bold transition-colors">
                 Close Call
               </button>
             </div>
           </div>
        )}
      </div>

      {/* Controls Bar */}
      <div className="w-full max-w-4xl mt-6 px-6 flex items-center justify-center gap-4 md:gap-6">
        <button 
          onClick={toggleMute}
          className={`p-4 rounded-full transition-colors shadow-lg ${isMuted ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-stone-700 hover:bg-stone-600 text-white'}`}
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
        </button>

        <button 
          onClick={onClose}
          className="p-5 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-lg transform hover:scale-105 transition-all"
          title="End Call"
        >
          <PhoneOff className="w-8 h-8" />
        </button>

        <button 
          onClick={toggleVideo}
          className={`p-4 rounded-full transition-colors shadow-lg ${isVideoOff ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-stone-700 hover:bg-stone-600 text-white'}`}
          title={isVideoOff ? "Turn Video On" : "Turn Video Off"}
        >
          {isVideoOff ? <VideoOff className="w-6 h-6" /> : <Video className="w-6 h-6" />}
        </button>
        
        <button 
          onClick={() => setShowTranscript(!showTranscript)}
          className={`p-4 rounded-full transition-colors shadow-lg ${showTranscript ? 'bg-blue-600 text-white' : 'bg-stone-700 hover:bg-stone-600 text-white'}`}
          title="Toggle Transcript"
        >
          <MessageSquare className="w-6 h-6" />
        </button>
      </div>
      
      <p className="text-white/40 text-xs mt-4 font-medium">Secured by KisanRaksha AI</p>
    </div>
  );
};

// --- Audio Helper Functions ---

function createBlob(data: Float32Array): { data: string; mimeType: string } {
  const l = data.length;
  const int16 = new Int16Array(l);
  for (let i = 0; i < l; i++) {
    int16[i] = data[i] * 32768;
  }
  return {
    data: encode(new Uint8Array(int16.buffer)),
    mimeType: 'audio/pcm;rate=16000',
  };
}

function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export default LiveExpertCall;