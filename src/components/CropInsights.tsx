import { Sprout, Droplets, Thermometer, Sun, Wind, ChevronRight, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const cropPresets = [
  { 
    name: 'Wheat (गेहूं)', 
    stage: 'Vegetative', 
    waterNeed: 'Medium (6-8mm/day)', 
    idealTemp: '15-25°C', 
    pestRisk: 'Low',
    color: 'bg-amber-50 text-amber-700 border-amber-100',
    icon: <Sprout className="text-amber-600" />
  },
  { 
    name: 'Rice (चावल)', 
    stage: 'Tillering', 
    waterNeed: 'High (10-15mm/day)', 
    idealTemp: '20-35°C', 
    pestRisk: 'Medium',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    icon: <Droplets className="text-emerald-600" />
  },
  { 
    name: 'Cotton (कपास)', 
    stage: 'Boll Development', 
    waterNeed: 'Low-Medium', 
    idealTemp: '25-30°C', 
    pestRisk: 'High (Bollworm)',
    color: 'bg-slate-50 text-slate-700 border-slate-100',
    icon: <Sun className="text-slate-600" />
  }
];

export default function CropInsights() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Crop Insights</h2>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Specialized Maintenance Modules</p>
        </div>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            Live Analysis Active
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cropPresets.map((crop, i) => (
          <motion.div
            key={crop.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "p-6 rounded-[32px] border-2 transition-all hover:scale-[1.02] cursor-pointer group",
              crop.color
            )}
          >
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-white rounded-2xl shadow-sm">
                {crop.icon}
              </div>
              <ChevronRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            
            <h3 className="text-xl font-black mb-1">{crop.name}</h3>
            <p className="text-[11px] font-bold uppercase tracking-widest opacity-60 mb-6">Current: {crop.stage}</p>

            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="opacity-60 flex items-center gap-2 font-mono"><Droplets size={14}/> Water Req</span>
                <span>{crop.waterNeed}</span>
              </div>
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="opacity-60 flex items-center gap-2 font-mono"><Thermometer size={14}/> Ideal Temp</span>
                <span>{crop.idealTemp}</span>
              </div>
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="opacity-60 flex items-center gap-2 font-mono"><Wind size={14}/> Pest Alert</span>
                <span className={crop.pestRisk === 'High' ? 'text-red-500' : ''}>{crop.pestRisk}</span>
              </div>
            </div>

            <button className="w-full mt-8 py-3 bg-white/50 backdrop-blur-sm rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white transition-colors">
              Full Health Report
            </button>
          </motion.div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-[40px] p-10 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 blur-[100px] rounded-full" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-emerald-500 rounded-xl">
                <Info size={20} className="text-white" />
              </div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-emerald-400">Scientist's Note</span>
            </div>
            <h3 className="text-3xl font-black mb-4 leading-tight">Optimizing Nitrogen (N) for Wheat Yield</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Recent satellite imagery suggests a slight nitrogen deficiency in Sector B. We recommend a foliar spray within the next 48 hours before the predicted light drizzle to maximize absorption efficiency.
            </p>
            <div className="inline-flex gap-4">
              <div className="px-6 py-3 bg-emerald-500 rounded-2xl font-black text-sm hover:bg-emerald-400 transition-colors cursor-pointer">
                APPLY RECOMMENDATION
              </div>
              <div className="px-6 py-3 border border-white/10 rounded-2xl font-black text-sm hover:bg-white/5 transition-colors cursor-pointer">
                LEARN MORE
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
              <p className="text-3xl font-black text-emerald-400 tracking-tighter">88%</p>
              <p className="text-[10px] font-bold text-slate-500 uppercase mt-1">Accuracy Index</p>
            </div>
            <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
              <p className="text-3xl font-black text-blue-400 tracking-tighter">+12%</p>
              <p className="text-[10px] font-bold text-slate-500 uppercase mt-1">Est. Yield Growth</p>
            </div>
            <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
              <p className="text-3xl font-black text-amber-400 tracking-tighter">-20%</p>
              <p className="text-[10px] font-bold text-slate-500 uppercase mt-1">Water Waste</p>
            </div>
            <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
              <p className="text-3xl font-black text-purple-400 tracking-tighter">9.2</p>
              <p className="text-[10px] font-bold text-slate-500 uppercase mt-1">Soil Health Score</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
