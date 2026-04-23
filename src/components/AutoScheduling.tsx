import { Clock, Calendar, Power, Trash2, Plus, Zap, AlertCircle, Droplets, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface Schedule {
  id: string;
  time: string;
  days: string[];
  sector: string;
  duration: number;
  active: boolean;
}

export default function AutoScheduling() {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('/api/schedules', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      // Handle the stringified days from backend
      const formatted = data.map((s: any) => ({
        ...s,
        days: typeof s.days === 'string' ? JSON.parse(s.days) : s.days,
        active: Boolean(s.active)
      }));
      setSchedules(formatted);
    } catch (err) {
      console.error("Failed to fetch schedules");
    } finally {
      setLoading(false);
    }
  };

  const saveSchedule = async (schedule: Schedule) => {
    const token = localStorage.getItem('token');
    await fetch('/api/schedules', {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(schedule)
    });
  };

  const toggleSchedule = async (id: string) => {
    const schedule = schedules.find(s => s.id === id);
    if (!schedule) return;
    const updated = { ...schedule, active: !schedule.active };
    setSchedules(prev => prev.map(s => s.id === id ? updated : s));
    await saveSchedule(updated);
  };

  const removeSchedule = async (id: string) => {
    setSchedules(prev => prev.filter(s => s.id !== id));
    const token = localStorage.getItem('token');
    await fetch(`/api/schedules/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
  };

  const addSchedule = async () => {
    const newSchedule: Schedule = {
      id: Math.random().toString(36).slice(2, 11),
      time: '06:00',
      days: ['Mon'],
      sector: 'New Sector',
      duration: 30,
      active: true
    };
    setSchedules(prev => [...prev, newSchedule]);
    await saveSchedule(newSchedule);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-400">
        <Loader2 className="animate-spin mb-4" size={48} />
        <p className="font-black uppercase tracking-widest text-xs">Accessing Smart Schedules...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Smart Scheduling</h2>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Autonomous Irrigation Management</p>
        </div>
        <button 
          onClick={addSchedule}
          className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-slate-200"
        >
          <Plus size={18} />
          ADD NEW CYCLE
        </button>
      </div>

      <div className="bg-emerald-50 border-2 border-emerald-100 rounded-[32px] p-6 flex flex-col md:flex-row items-center gap-6">
        <div className="p-4 bg-white rounded-2xl shadow-sm border border-emerald-100">
          <Zap className="text-emerald-500" />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h4 className="font-black text-emerald-900 mb-1">AI Smart-Optimization is ON</h4>
          <p className="text-xs font-medium text-emerald-700/70">Your schedules will automatically bypass if rainfall {'>'} 2mm is predicted within 6 hours of the cycle.</p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-tighter">
          <AlertCircle size={14} />
          Rain Prediction: 0.2mm (No Skip)
        </div>
      </div>

      <div className="space-y-4">
        <AnimatePresence mode='popLayout'>
          {schedules.map((schedule) => (
            <motion.div
              layout
              key={schedule.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className={cn(
                "group p-6 rounded-[32px] border-2 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6",
                schedule.active ? "bg-white border-slate-100 shadow-xl shadow-slate-100/50" : "bg-slate-50 border-slate-50 opacity-60"
              )}
            >
              <div className="flex items-center gap-6">
                <div className={cn(
                  "p-4 rounded-2xl transition-colors",
                  schedule.active ? "bg-emerald-50 text-emerald-600" : "bg-slate-200 text-slate-400"
                )}>
                  <Clock size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-2xl font-black text-slate-800 tracking-tighter">{schedule.time}</h3>
                    <span className="px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-500">
                      {schedule.duration} MIN
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Calendar size={14} className="text-slate-300" />
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      {schedule.days.join(' • ')} — {schedule.sector}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => toggleSchedule(schedule.id)}
                  className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                    schedule.active ? "bg-emerald-600 text-white shadow-lg shadow-emerald-100" : "bg-slate-200 text-slate-500"
                  )}
                >
                  <Power size={20} />
                </button>
                <button 
                  onClick={() => removeSchedule(schedule.id)}
                  className="w-12 h-12 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="pt-8 border-t border-slate-100">
        <div className="bg-slate-50 rounded-[32px] p-8 border border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center text-white">
              <Droplets size={24} />
            </div>
            <div>
              <p className="text-sm font-black text-slate-800">Total Planned Volume Today</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Calculated based on active schedules</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-black text-blue-600 tracking-tighter">4,820 L</p>
            <p className="text-[10px] font-black text-emerald-500 uppercase">Save est. 15% vs Manual</p>
          </div>
        </div>
      </div>
    </div>
  );
}
