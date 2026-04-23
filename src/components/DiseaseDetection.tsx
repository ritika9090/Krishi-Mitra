import { useState, useRef } from 'react';
import { Camera, Upload, Loader2, AlertCircle, CheckCircle2, Leaf, Info, Zap } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function DiseaseDetection() {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!image) return;
    setLoading(true);
    setResult(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      // Extract base64 data
      const base64Data = image.split(',')[1];
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            parts: [
              { text: "Analyze this crop leaf image for potential diseases or stress. Provide a structured response with: 1. Disease Name (or 'Healthy'), 2. Confidence percentage, 3. Severity (Low, Medium, High), 4. Recommended Action (pesticide, water, fertilizer), 5. Prevention tips." },
              {
                inlineData: {
                  mimeType: "image/jpeg", // Assuming JPEG/PNG handled
                  data: base64Data,
                },
              },
            ],
          },
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "object",
            properties: {
              diseaseName: { type: "string" },
              confidence: { type: "string" },
              severity: { type: "string" },
              action: { type: "string" },
              prevention: { type: "string" }
            },
            required: ["diseaseName", "confidence", "severity", "action", "prevention"]
          }
        }
      });

      const analysis = JSON.parse(response.text || '{}');
      setResult(analysis);
    } catch (error) {
      console.error("Analysis failed:", error);
      setResult({ error: "Failed to analyze image. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <Leaf className="text-emerald-600" size={36} />
            Disease Detection
          </h2>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">AI-Powered Crop Pathology</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className={cn(
              "relative aspect-square rounded-[40px] border-4 border-dashed border-slate-200 bg-white flex flex-col items-center justify-center cursor-pointer hover:border-emerald-500 hover:bg-emerald-50/10 transition-all overflow-hidden",
              image && "border-solid border-emerald-500"
            )}
          >
            {image ? (
              <img src={image} alt="Crop to analyze" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center p-8">
                <div className="w-16 h-16 bg-slate-100 rounded-3xl flex items-center justify-center mx-auto mb-4 text-slate-400">
                  <Camera size={32} />
                </div>
                <p className="text-lg font-black text-slate-600">Take or Upload Photo</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">Leaf, stem, or fruit close-up</p>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept="image/*" 
              className="hidden" 
            />
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => { setImage(null); setResult(null); }}
              className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all"
            >
              Clear
            </button>
            <button
              onClick={analyzeImage}
              disabled={!image || loading}
              className="flex-[2] py-4 bg-emerald-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/20 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Zap size={18} />}
              {loading ? 'Analyzing...' : 'Analyze Health'}
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {!result && !loading && (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="bg-slate-100/50 rounded-[40px] p-10 h-full flex flex-col items-center justify-center text-center opacity-50"
              >
                <Info size={48} className="mb-4 text-slate-400" />
                <h4 className="font-black text-slate-600 uppercase tracking-widest">Awaiting Input</h4>
                <p className="text-sm font-medium text-slate-500 mt-2">Upload a leaf photo to get AI health diagnosis and recovery plan.</p>
              </motion.div>
            )}

            {loading && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="bg-white rounded-[40px] p-10 h-full border border-slate-100 flex flex-col items-center justify-center text-center"
              >
                <div className="relative mb-8">
                  <div className="w-24 h-24 border-4 border-emerald-100 rounded-full animate-[spin_2s_linear_infinite]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Leaf className="text-emerald-500 animate-pulse" size={40} />
                  </div>
                </div>
                <h4 className="text-xl font-black text-slate-800">Krishi Intelligence Active</h4>
                <p className="text-sm font-medium text-slate-400 mt-2">Comparing pixels with 50,000+ agricultural datasets...</p>
              </motion.div>
            )}

            {result && !result.error && (
              <motion.div 
                key="result"
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-xl space-y-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Diagnosis Result</p>
                    <h3 className="text-3xl font-black text-slate-900 tracking-tighter">{result.diseaseName}</h3>
                  </div>
                  <div className={cn(
                    "p-4 rounded-2xl flex items-center justify-center",
                    result.diseaseName.toLowerCase().includes('healthy') ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
                  )}>
                    {result.diseaseName.toLowerCase().includes('healthy') ? <CheckCircle2 size={32} /> : <AlertCircle size={32} />}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Confidence</p>
                    <p className="text-xl font-black text-slate-800">{result.confidence}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Severity</p>
                    <p className={cn("text-xl font-black", result.severity.toLowerCase() === 'high' ? "text-red-500" : "text-amber-500")}>
                      {result.severity}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Zap size={14} /> Immediate Action
                    </p>
                    <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100 text-sm font-bold text-slate-700">
                      {result.action}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Info size={14} /> Long-term Prevention
                    </p>
                    <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100 text-sm font-bold text-slate-700">
                      {result.prevention}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {result?.error && (
              <motion.div 
                key="error"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="bg-red-50 rounded-[40px] p-10 h-full border border-red-100 flex flex-col items-center justify-center text-center text-red-600"
              >
                <AlertCircle size={48} className="mb-4" />
                <p className="font-black uppercase tracking-widest">{result.error}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
