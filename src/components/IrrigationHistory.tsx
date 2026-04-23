import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IrrigationLog } from '../types';
import { Calendar, Droplets, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function IrrigationHistory() {
  const [logs, setLogs] = useState<IrrigationLog[]>([]);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchHistory = async () => {
      const token = localStorage.getItem('token');
      try {
        const res = await fetch('/api/history', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        setLogs(data);
      } catch (err) {
        console.error('History fetch error');
      }
    };
    fetchHistory();
    // Poll for updates every 10 seconds for demo
    const interval = setInterval(fetchHistory, 10000);
    return () => clearInterval(interval);
  }, []);

  if (logs.length === 0) {
    return (
      <div className="text-center py-12 border-2 border-dashed border-stone-100 rounded-2xl">
        <HistoryPlaceholder />
        <p className="mt-4 text-stone-400 font-medium">No irrigation history yet.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="text-left border-b border-slate-100">
            <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date & Time</th>
            <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sector</th>
            <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Duration</th>
            <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {logs.map((log) => (
            <motion.tr 
              key={log.id} 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="group hover:bg-slate-50 transition-colors"
            >
              <td className="py-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-white transition-colors border border-slate-100">
                    <Calendar size={14} className="text-slate-400" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      {new Date(log.timestamp).toLocaleDateString()}
                    </p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">
                      {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              </td>
              <td className="py-4">
                <span className="px-2.5 py-1 bg-slate-50 text-slate-600 text-[10px] font-bold rounded uppercase border border-slate-100">
                  {log.sector}
                </span>
              </td>
              <td className="py-4">
                <div className="flex items-center gap-1.5 text-slate-600">
                  <Clock size={14} className="text-slate-400" />
                  <span className="text-sm font-bold">{log.duration} min</span>
                </div>
              </td>
              <td className="py-4 text-right font-mono">
                <span className="text-sm font-bold text-emerald-600">{log.amount_gallons}L</span>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function HistoryPlaceholder() {
  return (
    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto text-slate-200 border border-slate-100">
      <Droplets size={32} />
    </div>
  );
}
