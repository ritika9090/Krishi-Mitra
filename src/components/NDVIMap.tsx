import { useEffect, useRef, useState } from 'react';
import { Layers, MousePointer2, Info, Maximize2, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function NDVIMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [view, setView] = useState<'ndvi' | 'thermal'>('ndvi');
  const [hoverInfo, setHoverInfo] = useState<{ x: number, y: number, value: number, sector: string } | null>(null);

  const [selectedSector, setSelectedSector] = useState<string | null>(null);

  const sectorHistory = [
    { week: 'W1', value: 0.65 },
    { week: 'W2', value: 0.68 },
    { week: 'W3', value: 0.75 },
    { week: 'W4', value: 0.72 },
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawField = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Satellite Imagery Background (Simulated)
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Base texture
      for(let i=0; i<canvas.width; i+=40) {
        for(let j=0; j<canvas.height; j+=40) {
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(i, j, 38, 38);
        }
      }
      
      // NDVI Field
      ctx.save();
      const gradient = ctx.createRadialGradient(300, 225, 50, 300, 225, 300);
      if (view === 'ndvi') {
        gradient.addColorStop(0, '#10b981'); // Healthy
        gradient.addColorStop(0.5, '#34d399'); 
        gradient.addColorStop(0.8, '#fbbf24'); // Stress
        gradient.addColorStop(1, '#ef4444');    // Danger
      } else {
        gradient.addColorStop(0, '#3b82f6'); // Cool
        gradient.addColorStop(0.5, '#60a5fa'); 
        gradient.addColorStop(0.8, '#f472b6'); // Hot
        gradient.addColorStop(1, '#ef4444');    // Extreme
      }

      ctx.fillStyle = gradient;
      ctx.globalAlpha = 0.8;
      
      ctx.beginPath();
      ctx.moveTo(100, 100);
      ctx.lineTo(500, 80);
      ctx.lineTo(550, 350);
      ctx.lineTo(80, 400);
      ctx.closePath();
      ctx.shadowBlur = 20;
      ctx.shadowColor = 'rgba(0,0,0,0.5)';
      ctx.fill();
      ctx.restore();

      // Sectors
      ctx.strokeStyle = 'rgba(255,255,255,0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(300, 90);
      ctx.lineTo(320, 370);
      ctx.stroke();

      // Plot grid
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.setLineDash([5, 5]);
      ctx.strokeRect(0, 0, canvas.width, canvas.height);
      ctx.setLineDash([]);
    };

    drawField();
  }, [view]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Simulate finding data at this point
    if (x > 100 && x < 550 && y > 80 && y < 400) {
       setHoverInfo({
         x: e.clientX - rect.left,
         y: e.clientY - rect.top,
         value: 0.72 + (Math.random() * 0.1),
         sector: x < 300 ? 'Sector Alpha' : 'Sector Omega'
       });
    } else {
       setHoverInfo(null);
    }
  };

  const handleClick = () => {
    if (hoverInfo) {
      setSelectedSector(hoverInfo.sector);
    } else {
      setSelectedSector(null);
    }
  };

  return (
    <div className="w-full h-full relative cursor-crosshair overflow-hidden group">
      <canvas 
        ref={canvasRef} 
        width={600} 
        height={450} 
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoverInfo(null)}
        onClick={handleClick}
        className="w-full h-full object-cover transition-opacity duration-500"
      />
      
      <div className="absolute top-6 left-6 flex gap-3">
        <button 
          onClick={() => setView('ndvi')}
          className={cn(
            "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg",
            view === 'ndvi' ? "bg-emerald-600 text-white" : "bg-white/80 backdrop-blur text-slate-600 hover:bg-white"
          )}
        >
          NDVI Health
        </button>
        <button 
          onClick={() => setView('thermal')}
          className={cn(
            "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg",
            view === 'thermal' ? "bg-blue-600 text-white" : "bg-white/80 backdrop-blur text-slate-600 hover:bg-white"
          )}
        >
          Thermal Stress
        </button>
      </div>

      {/* Selected Sector Detail Panel */}
      <AnimatePresence>
        {selectedSector && (
          <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            className="absolute top-6 right-6 w-64 bg-white/95 backdrop-blur rounded-[32px] p-6 shadow-2xl border border-slate-100 z-20"
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600">{selectedSector}</p>
              <button onClick={() => setSelectedSector(null)} className="text-slate-400 hover:text-slate-900"><X size={16} /></button>
            </div>
            <div className="mb-6 text-center">
              <p className="text-4xl font-black tracking-tighter text-slate-900">0.78</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Avg Growth Index</p>
            </div>
            <div className="space-y-4">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Growth Trend</p>
              <div className="flex items-end justify-between h-12 gap-1 px-2">
                {sectorHistory.map((h, i) => (
                  <div key={i} className="flex flex-col items-center gap-1 flex-1">
                    <div 
                      className="w-full bg-emerald-500 rounded-sm" 
                      style={{ height: `${h.value * 100}%` }}
                    />
                    <span className="text-[8px] font-bold text-slate-400">{h.week}</span>
                  </div>
                ))}
              </div>
            </div>
            <button className="w-full mt-8 bg-slate-900 text-white rounded-2xl py-3 text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all">
              Full Analytics
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute top-6 right-6 flex flex-col gap-2">
        <ActionButton icon={<Layers size={18}/>} />
        <ActionButton icon={<Maximize2 size={18}/>} />
        <ActionButton icon={<Info size={18}/>} />
      </div>

      <AnimatePresence>
        {hoverInfo && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute z-10 pointer-events-none bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-white/10"
            style={{ left: hoverInfo.x + 20, top: hoverInfo.y - 40 }}
          >
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400 mb-1">{hoverInfo.sector}</p>
            <div className="flex items-end gap-3">
              <p className="text-2xl font-black tracking-tighter">{view === 'ndvi' ? hoverInfo.value.toFixed(2) : '28.4°C'}</p>
              <span className="text-[10px] font-bold text-slate-400 uppercase mb-1">
                {view === 'ndvi' ? 'Vegetation Index' : 'Surface Temp'}
              </span>
            </div>
            <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[9px] font-black uppercase tracking-widest text-emerald-400">Excellent Range</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-6 left-6 flex items-center gap-6 bg-white/80 backdrop-blur px-6 py-4 rounded-[24px] shadow-xl border border-white">
        <LegendItem color="bg-emerald-500" label="Dense" />
        <LegendItem color="bg-yellow-500" label="Medium" />
        <LegendItem color="bg-red-500" label="Stress" />
        <div className="w-px h-6 bg-slate-200 mx-2" />
        <div className="flex items-center gap-2">
           <MousePointer2 size={14} className="text-slate-400" />
           <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Hover to select</span>
        </div>
      </div>
    </div>
  );
}

function ActionButton({ icon }: { icon: React.ReactNode }) {
  return (
    <button className="w-10 h-10 bg-white/80 backdrop-blur rounded-xl flex items-center justify-center text-slate-600 shadow-lg hover:bg-white transition-all">
      {icon}
    </button>
  );
}

function LegendItem({ color, label }: { color: string, label: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className={cn("w-3 h-3 rounded-full", color)} />
      <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">{label}</span>
    </div>
  );
}
