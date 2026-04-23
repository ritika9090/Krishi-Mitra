import { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Send, Loader2, Sparkles, Volume2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function VoiceAssistant() {
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', text: string }[]>([
    { role: 'assistant', text: "Namaste! I'm your Krishi-Mitra AI. I'm connected to your field sensors and satellite data. How can I guide your farming decisions today?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-IN'; // Set to Indian English for local feel

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputValue(transcript);
        handleSend(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setIsListening(true);
      recognitionRef.current?.start();
    }
  };

  const handleSend = async (text: string = inputValue) => {
    if (!text.trim()) return;

    const newMessages = [...messages, { role: 'user' as const, text }];
    setMessages(newMessages);
    setInputValue('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: text,
        config: {
          systemInstruction: "You are Krishi-Mitra AI, a wise and friendly agricultural assistant for Indian farmers. Provide hyper-local advice using metrics like NDVI (crop health), soil moisture, and weather predictions. Use encouraging language. If asked about irrigation, mention the 'Smart Scheduling' feature. Keep answers concise and helpful for mobile viewing in field conditions.",
        }
      });

      const assistantText = response.text || "I'm sorry, I couldn't process that.";
      setMessages(prev => [...prev, { role: 'assistant', text: assistantText }]);
      
      // Optional: Text to speech
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(assistantText);
        window.speechSynthesis.speak(utterance);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', text: "Service unavailable. Please check your connection." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-160px)] flex flex-col bg-white rounded-[40px] border border-slate-100 shadow-2xl overflow-hidden">
      <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-emerald-950 text-white">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-emerald-500 rounded-2xl shadow-lg shadow-emerald-500/20">
            <Sparkles size={24} />
          </div>
          <div>
            <h3 className="text-xl font-black tracking-tight">Krishi-Mitra Intelligence</h3>
            <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em]">Neural Farm Engine • v2.0</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isListening && (
            <motion.div 
              animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }} 
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-3 h-3 bg-red-500 rounded-full shadow-[0_0_15px_rgba(239,68,68,0.5)]" 
            />
          )}
          <span className="text-[10px] font-black uppercase tracking-widest text-emerald-100/50">
            {isListening ? 'Capturing Voice...' : 'Core Active'}
          </span>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 p-10 overflow-y-auto space-y-8 scrollbar-hide bg-slate-50/50">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={cn(
              "flex flex-col max-w-[85%]",
              msg.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
            )}
          >
            <div className={cn(
              "p-6 rounded-[32px] text-sm font-bold leading-relaxed shadow-sm transition-all",
              msg.role === 'user' 
                ? "bg-slate-900 text-white rounded-tr-none" 
                : "bg-white text-slate-800 border border-slate-100 rounded-tl-none"
            )}>
              {msg.text}
            </div>
            <div className="flex items-center gap-2 mt-2 px-2">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                {msg.role === 'user' ? 'Farmer' : 'Mitra-AI'}
              </span>
              {msg.role === 'assistant' && (
                <button 
                  onClick={() => {
                    const utterance = new SpeechSynthesisUtterance(msg.text);
                    window.speechSynthesis.speak(utterance);
                  }}
                  className="p-1 hover:text-emerald-600 transition-colors"
                >
                  <Volume2 size={12} />
                </button>
              )}
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex flex-col items-start mr-auto">
            <div className="bg-white p-6 rounded-[32px] rounded-tl-none border border-slate-100 shadow-sm flex items-center gap-3">
              <div className="flex gap-1">
                {[0, 1, 2].map(i => (
                  <motion.div 
                    key={i}
                    animate={{ y: [0, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.1 }}
                    className="w-1.5 h-1.5 bg-emerald-500 rounded-full"
                  />
                ))}
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Processing Data</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-8 bg-white border-t border-slate-100">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="flex items-center gap-4 bg-slate-50 p-3 rounded-[32px] border border-slate-200 focus-within:border-emerald-500 transition-all shadow-inner"
        >
          <button
            type="button"
            onClick={toggleListening}
            className={cn(
              "p-4 rounded-2xl transition-all shadow-lg",
              isListening 
                ? "bg-red-500 text-white animate-pulse" 
                : "bg-white text-emerald-600 hover:bg-emerald-50 shadow-emerald-500/10"
            )}
          >
            {isListening ? <MicOff size={24} /> : <Mic size={24} />}
          </button>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask Krishi-Mitra: 'When should I irrigate my wheat?'"
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-bold text-slate-700 placeholder:text-slate-300"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            className="p-4 bg-emerald-600 text-white rounded-2xl hover:bg-emerald-700 disabled:opacity-50 transition-all shadow-xl shadow-emerald-600/20"
          >
            <Send size={24} />
          </button>
        </form>
      </div>
    </div>
  );
}
