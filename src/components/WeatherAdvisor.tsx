import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Sun, CloudRain, Droplets, ArrowRight, CheckCircle2, Clock, AlertTriangle, Thermometer, Zap, Activity, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function WeatherAdvisor() {
  const { t } = useTranslation();
  const [irrigating, setIrrigating] = useState(false);
  const [optimizationApplied, setOptimizationApplied] = useState(false);

  const [selectedDay, setSelectedDay] = useState(0);

  const forecast = [
    { day: 'Today', temp: 32, condition: 'Sunny', rain: 0, humidity: 45, wind: 12, icon: <Sun className="text-amber-500" /> },
    { day: 'Tue', temp: 34, condition: 'Cloudy', rain: 15, humidity: 55, wind: 10, icon: <Sun className="text-amber-400" /> },
    { day: 'Wed', temp: 28, condition: 'Rain', rain: 85, humidity: 82, wind: 18, icon: <CloudRain className="text-blue-500" /> },
  ];

  const handleIrrigate = async () => {
    setIrrigating(true);
    const token = localStorage.getItem('token');
    try {
      await fetch('/api/irrigate', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          sector: 'Sector A/C',
          duration: 15,
          amount_gallons: 400
        }),
      });
      setOptimizationApplied(true);
      setTimeout(() => setIrrigating(false), 2000);
    } catch (err) {
      setIrrigating(false);
    }
  };

  return (
    <div className="space-y-8 pb-20">
      {/* Critical Predictive Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-red-50 border border-red-100 rounded-[32px] p-6 flex items-start gap-4"
        >
          <div className="p-3 bg-red-500 rounded-2xl text-white">
            <AlertTriangle size={24} />
          </div>
          <div>
             <span className="text-[10px] font-black text-red-600 uppercase tracking-widest">Flash Flood Warning</span>
             <h4 className="text-xl font-black text-slate-900 mt-1 uppercase">Excess Rain Detected</h4>
             <p className="text-sm text-red-700/80 font-medium mt-2">Prediction: Level 3 saturation risk by Wednesday. Prepare drainage systems in low-lying sectors A-4 and B-2.</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-amber-50 border border-amber-100 rounded-[32px] p-6 flex items-start gap-4"
        >
          <div className="p-3 bg-amber-500 rounded-2xl text-white">
            <Thermometer size={24} />
          </div>
          <div>
             <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest">Drought Prediction</span>
             <h4 className="text-xl font-black text-slate-900 mt-1 uppercase">Heatwave Trajectory</h4>
             <p className="text-sm text-amber-700/80 font-medium mt-2">Extended dry spell projected for next 10 days. Deep root irrigation advised tonight to build reserves.</p>
          </div>
        </motion.div>
      </div>

      <div className="bg-gradient-to-br from-indigo-50 to-emerald-50 border border-indigo-100 rounded-[40px] p-10 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 p-8 opacity-5">
           <CloudRain size={200} className="text-indigo-900" />
        </div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="p-1 bg-indigo-500 rounded-lg text-white">
                <Zap size={14} />
              </div>
              <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em]">AI Pre-Rain Logic v2.4</p>
            </div>
            <h3 className="text-4xl font-black text-slate-900 tracking-tight leading-none">Pre-Rain Optimization</h3>
            <p className="text-lg text-slate-600 font-medium leading-relaxed">
              Autonomous system suggests skipping Wednesday's 4,000L cycle due to high storm probability.
            </p>
            
            <div className="flex gap-4 pt-4">
              <button 
                onClick={handleIrrigate}
                disabled={irrigating || optimizationApplied}
                className={cn(
                  "flex-1 text-[11px] font-black py-5 rounded-2xl transition-all flex items-center justify-center gap-3 uppercase tracking-widest shadow-xl",
                  optimizationApplied ? "bg-emerald-500 text-white" : "bg-slate-900 text-white hover:bg-black"
                )}
              >
                {irrigating ? <Loader2 className="animate-spin" size={18} /> : optimizationApplied ? <CheckCircle2 size={18} /> : "Authorize Shift"}
                {!irrigating && !optimizationApplied && <ArrowRight size={16} />}
                {optimizationApplied && "System Balanced"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <MetricBox label="Current Humidity" value="45%" sub="Optimal" icon={<Droplets size={16} className="text-blue-500" />} />
            <MetricBox label="Soil Absorption" value="1.2cm/hr" sub="Clogged" icon={<Activity size={16} className="text-indigo-500" />} />
            <MetricBox label="Storm Conf." value="85%" sub="Critical" icon={<CloudRain size={16} className="text-blue-600" />} />
            <MetricBox label="Saved Estimate" value="4.2k Liters" sub="Valuable" icon={<Zap size={16} className="text-amber-500" />} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
           <div className="grid grid-cols-3 gap-4">
            {forecast.map((f, i) => (
              <button 
                key={i} 
                onClick={() => setSelectedDay(i)}
                className={cn(
                  "p-6 rounded-[32px] border transition-all text-center space-y-3 group shadow-sm",
                  selectedDay === i ? "bg-white border-emerald-500 shadow-xl ring-4 ring-emerald-50" : "bg-white border-slate-100 hover:border-emerald-200"
                )}
              >
                 <p className="text-[10px] font-black text-slate-400 tracking-widest uppercase">{f.day}</p>
                 <div className="flex justify-center py-2 group-hover:scale-110 transition-transform duration-500">
                   {f.icon}
                 </div>
                 <p className="text-2xl font-black text-slate-900 tracking-tighter">{f.temp}°C</p>
                 <div className="flex items-center justify-center gap-1.5 pt-1">
                   <Droplets size={12} className="text-blue-400" />
                   <span className="text-[11px] font-black text-slate-500 uppercase">{f.rain}% Rain</span>
                 </div>
              </button>
            ))}
          </div>

          <AnimatePresence mode='wait'>
            <motion.div
              key={selectedDay}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-sm"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight">{forecast[selectedDay].day} Advanced Metrics</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Satellite + Ground Sensor Fusion</p>
                </div>
                <div className="px-4 py-2 bg-emerald-50 text-emerald-700 text-[10px] font-black rounded-xl uppercase tracking-widest">
                  {selectedDay === 2 ? 'Storm Shield Enabled' : 'Yield Optima'}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-slate-50 rounded-3xl p-6 space-y-4">
                  <DetailRow label="Dew Point" value="21°C" />
                  <DetailRow label="Cloud Cover" value={selectedDay === 2 ? "92%" : "12%"} />
                  <DetailRow label="Visibility" value="12.4 km" />
                  <DetailRow label="Pressure" value="1012 hPa" />
                </div>
                <div className="bg-slate-50 rounded-3xl p-6 space-y-4">
                  <DetailRow label="Rel. Humidity" value={`${forecast[selectedDay].humidity}%`} />
                  <DetailRow label="Avg Wind" value={`${forecast[selectedDay].wind} km/h`} />
                  <DetailRow label="UV Index" value={selectedDay === 2 ? "1 / Low" : "8 / High"} />
                  <DetailRow label="Irrig. Need" value={selectedDay === 2 ? "0% (Wait)" : "45% (Nominal)"} />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 rounded-[40px] p-8 text-white relative overflow-hidden">
             <div className="absolute bottom-0 right-0 p-4 opacity-10">
                <Leaf size={100} className="text-emerald-500" />
             </div>
             <h4 className="text-xl font-black tracking-tight mb-4 flex items-center gap-3">
               <Activity className="text-emerald-500" />
               Soil Health AI
             </h4>
             <div className="space-y-4 mb-8">
               <SoilMetric label="Ph Level" value="6.8" target="7.0" />
               <SoilMetric label="Nitrogen" value="High" target="Med" isStatus />
               <SoilMetric label="Organic Matter" value="3.2%" target="4.5%" />
             </div>
             <div className="pt-6 border-t border-white/10">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Recommended Fertilizer</p>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                   <p className="text-sm font-bold text-white mb-1">DAP (Diammonium Phosphate)</p>
                   <p className="text-xs text-slate-400">45kg / acre before Wednesday's rainfall for max uptake.</p>
                </div>
             </div>
          </div>

          <div className="bg-emerald-50 border-2 border-emerald-100 rounded-[32px] p-8 group">
            <h4 className="text-sm font-black text-emerald-900 uppercase tracking-widest mb-4">Advisor Confidence</h4>
            <div className="flex items-end gap-2 mb-6">
               <p className="text-5xl font-black text-emerald-600 leading-none">98</p>
               <span className="text-xl font-bold text-emerald-400 mb-1">%</span>
            </div>
            <p className="text-xs font-semibold text-emerald-700/80 leading-relaxed group-hover:translate-x-1 transition-transform cursor-pointer">
              Our advisor is using deep learning models trained on 12 years of Indian climatic data. Trust the harvest.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricBox({ label, value, sub, icon }: any) {
  return (
    <div className="bg-white/60 backdrop-blur-md border border-white/40 p-4 rounded-3xl group hover:bg-white transition-all">
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">{label}</p>
      </div>
      <p className="text-xl font-black text-slate-900 tracking-tighter">{value}</p>
      <p className="text-[9px] font-bold text-slate-500 uppercase mt-1">{sub}</p>
    </div>
  );
}

function DetailRow({ label, value }: any) {
  return (
    <div className="flex justify-between items-center py-1.5 border-b border-slate-200 last:border-0">
      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{label}</span>
      <span className="text-sm font-black text-slate-800 tracking-tight">{value}</span>
    </div>
  );
}

function SoilMetric({ label, value, target, isStatus }: any) {
  return (
    <div className="flex justify-between items-end">
      <div>
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">{label}</p>
        <p className="text-lg font-black text-white">{value}</p>
      </div>
      <div className="text-right">
        {!isStatus && <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Goal: {target}</p>}
        <div className={cn(
          "px-2 py-0.5 rounded-lg text-[8px] font-bold uppercase",
          isStatus ? "bg-red-500/20 text-red-500" : "bg-emerald-500/20 text-emerald-500"
        )}>
          {isStatus ? 'Exceeding' : 'Balanced'}
        </div>
      </div>
    </div>
  );
}

const Loader2 = ({ className, size }: any) => (
  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
    <Activity className={className} size={size} />
  </motion.div>
);
