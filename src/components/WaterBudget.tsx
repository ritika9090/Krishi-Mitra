import { useState } from 'react';
import { Wallet, Droplets, TrendingDown, Calendar, PieChart, ArrowUpRight, ArrowDownRight, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { PieChart as RePieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { cn } from '../lib/utils';

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

export default function WaterBudget() {
  const [budget, setBudget] = useState({
    monthly: 5000,
    used: 3240,
    projected: 4800
  });

  const [selectedMonth, setSelectedMonth] = useState('April 2026');
  const [events, setEvents] = useState([
    { date: '2026-04-12', type: 'Irrigation', volume: 450, cost: 380, sector: 'Sector A' },
    { date: '2026-04-15', type: 'Rain Skip', volume: 0, cost: 0, sector: 'All' },
    { date: '2026-04-18', type: 'Irrigation', volume: 320, cost: 260, sector: 'Sector B' },
    { date: '2026-04-20', type: 'Maintenance', volume: 50, cost: 45, sector: 'Main Valve' },
  ]);

  const data = [
    { name: 'Used', value: budget.used },
    { name: 'Remaining', value: budget.monthly - budget.used },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <Wallet className="text-emerald-600" size={36} />
            Water Budget
          </h2>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Sustainability & Cost Controller</p>
        </div>
        <div className="flex gap-2">
          <select 
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="bg-white p-3 rounded-2xl border border-slate-100 font-black uppercase tracking-widest text-slate-600 shadow-sm text-xs focus:ring-emerald-500"
          >
            <option>April 2026</option>
            <option>March 2026</option>
            <option>February 2026</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Main Card */}
          <div className="bg-white rounded-[40px] p-10 border border-slate-100 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[80px] rounded-full -mr-32 -mt-32" />
            
            <div className="flex flex-col md:flex-row justify-between gap-12 relative z-10">
              <div className="space-y-8 flex-1">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2">Monthly Allocation</p>
                  <p className="text-6xl font-black text-slate-900 tracking-tighter">{budget.monthly} <span className="text-2xl text-slate-300">m³</span></p>
                </div>
                
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Usage</p>
                    </div>
                    <p className="text-2xl font-black text-slate-800">{budget.used} m³</p>
                    <div className="flex items-center gap-1 text-emerald-500 font-bold text-xs mt-1">
                      <ArrowDownRight size={14} /> 12% under avg.
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-2 h-2 rounded-full bg-amber-500" />
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Projected End</p>
                    </div>
                    <p className="text-2xl font-black text-slate-800">{budget.projected} m³</p>
                    <div className="flex items-center gap-1 text-red-500 font-bold text-xs mt-1">
                      <ArrowUpRight size={14} /> 4% vs last mo.
                    </div>
                  </div>
                </div>

                <div className="w-full bg-slate-100 h-6 rounded-full overflow-hidden relative">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(budget.used / budget.monthly) * 100}%` }}
                    className="h-full bg-slate-900 rounded-full flex items-center justify-end px-3"
                  >
                    <span className="text-[9px] font-black text-white">{Math.round((budget.used / budget.monthly) * 100)}%</span>
                  </motion.div>
                </div>
              </div>

              <div className="w-full md:w-64 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RePieChart>
                    <Pie
                      data={data}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#1e293b' : '#f1f5f9'} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                  </RePieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Detailed Log */}
          <div className="bg-white rounded-[32px] border border-slate-100 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between">
              <h4 className="font-black text-slate-800 uppercase tracking-widest text-xs">Usage Log (Last 10 Days)</h4>
              <button className="text-[10px] font-black text-emerald-600 uppercase tracking-widest hover:underline">Download CSV</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Type</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Sector</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Vol (m³)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {events.map((ev, i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-xs font-bold text-slate-600">{ev.date}</td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest",
                          ev.type === 'Irrigation' ? "bg-blue-100 text-blue-600" : 
                          ev.type === 'Rain Skip' ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-600"
                        )}>
                          {ev.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs font-bold text-slate-600">{ev.sector}</td>
                      <td className="px-6 py-4 text-xs font-black text-slate-800 text-right">{ev.volume}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900 rounded-[32px] p-8 text-white">
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 bg-white/10 rounded-2xl">
                  <TrendingDown className="text-emerald-400" />
                </div>
                <div className="bg-emerald-500 text-white text-[10px] font-black px-2 py-1 rounded-lg">SMART-SAVE ACTIVE</div>
              </div>
              <h4 className="text-xl font-black mb-2">Efficiency Savings</h4>
              <p className="text-slate-400 text-sm font-medium mb-6">Autonomous AI modulation has saved you 420m³ of water this month.</p>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Est. Cost Saved</p>
                  <p className="text-2xl font-black text-white">₹ 4,320.00</p>
                </div>
                <button className="px-4 py-2 bg-white text-black rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-400 transition-colors">Details</button>
              </div>
            </div>
            <div className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 bg-blue-50 rounded-2xl">
                  <Droplets className="text-blue-500" />
                </div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Zone B-4 Focus</div>
              </div>
              <h4 className="text-xl font-black text-slate-800 mb-2">High Consumption Alert</h4>
              <p className="text-slate-500 text-sm font-medium mb-6">Sector 4 is using 18% more water than predicted based on NDVI satellite density.</p>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Excessive</p>
                  <p className="text-2xl font-black text-red-500">112 m³</p>
                </div>
                <button className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-colors">Recalibrate</button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm">
            <h4 className="font-black text-slate-800 uppercase tracking-widest mb-6">Sector Breakdown</h4>
            <div className="space-y-6">
              <SectorProgress name="Sector A (Wheat)" value={45} color="bg-emerald-500" />
              <SectorProgress name="Sector B (Rice)" value={78} color="bg-blue-500" />
              <SectorProgress name="Sector C (Cotton)" value={12} color="bg-amber-500" />
              <SectorProgress name="Orchard" value={34} color="bg-purple-500" />
            </div>
          </div>

          <div className="bg-emerald-50 border-2 border-emerald-100 rounded-[32px] p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-500 rounded-xl text-white">
                <PieChart size={20} />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-800">Carbon Credit Est.</span>
            </div>
            <h4 className="text-2xl font-black text-emerald-950 tracking-tighter">1.2 Tons</h4>
            <p className="text-emerald-700/70 text-xs font-semibold mt-2">Your smart water management has qualified you for carbon credits in the current agro-cycle.</p>
          </div>

          <div className="p-6 bg-slate-100/50 rounded-2xl flex items-start gap-3">
             <Info className="text-slate-400 shrink-0" size={18} />
             <p className="text-[10px] font-medium text-slate-500 leading-tight italic">
               *Calculation based on local municipal water rates and energy required for pumping.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectorProgress({ name, value, color }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-[11px] font-black uppercase tracking-wider">
        <span className="text-slate-500">{name}</span>
        <span className="text-slate-800">{value}%</span>
      </div>
      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          className={cn("h-full rounded-full", color)}
        />
      </div>
    </div>
  );
}
