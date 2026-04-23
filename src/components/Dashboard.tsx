import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Bell, Map as MapIcon, History, Droplets, TrendingUp, AlertTriangle, ChevronRight, Navigation, Zap, Leaf, Languages, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { cn } from '../lib/utils';
import NDVIMap from './NDVIMap';
import WeatherAdvisor from './WeatherAdvisor';
import IrrigationHistory from './IrrigationHistory';

const performanceData = [
  { name: 'Mon', usage: 400, saved: 200 },
  { name: 'Tue', usage: 300, saved: 250 },
  { name: 'Wed', usage: 500, saved: 150 },
  { name: 'Thu', usage: 280, saved: 300 },
  { name: 'Fri', usage: 180, saved: 400 },
  { name: 'Sat', usage: 200, saved: 380 },
  { name: 'Sun', usage: 250, saved: 350 },
];

export default function Dashboard() {
  const { t } = useTranslation();
  const [stats, setStats] = useState({
    avgNdvi: 0.72,
    waterUsage: '1,240',
    moisture: 42,
    activeAlerts: 1,
    location: { lat: '28.6139° N', lon: '77.2090° E', city: 'Delhi / NCR' }
  });

  const refreshLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setStats(prev => ({
          ...prev,
          location: {
            lat: `${position.coords.latitude.toFixed(4)}° N`,
            lon: `${position.coords.longitude.toFixed(4)}° E`,
            city: 'Detected Location'
          }
        }));
      });
    }
  };

  const [selectedCity, setSelectedCity] = useState('New Delhi, India');
  const indianCities = ['New Delhi, India', 'Ludhiana, Punjab', 'Nagpur, Maharashtra', 'Indore, MP', 'Vijayawada, AP', 'Coimbatore, TN'];

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-20 animate-in fade-in duration-700">
      {/* Location & Context Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 flex bg-slate-100/50 p-2 rounded-2xl border border-slate-200/50 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-200">
              <Navigation size={18} className="text-emerald-600" />
            </div>
            <div className="flex flex-wrap gap-4 md:gap-6 text-[10px] font-black uppercase tracking-widest text-slate-500">
              <span>LAT: {stats.location.lat}</span>
              <span>LON: {stats.location.lon}</span>
              <div className="relative group">
                <select 
                  value={selectedCity} 
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="bg-transparent border-none appearance-none font-black text-emerald-600 cursor-pointer focus:ring-0 pr-6"
                >
                  {indianCities.map(city => <option key={city} value={city}>{city}</option>)}
                </select>
                <ChevronRight size={14} className="absolute right-0 top-1/2 -translate-y-1/2 rotate-90 text-emerald-600 pointer-events-none" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={refreshLocation}
              className="px-4 py-2 bg-white text-emerald-600 text-[10px] font-black uppercase tracking-widest rounded-xl border border-emerald-100 hover:bg-emerald-50 transition-all flex items-center gap-2"
            >
              <Navigation size={14} />
              Locate Field
            </button>
            <div className="hidden sm:flex items-center gap-2 pr-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">LIVE SYNC</span>
            </div>
          </div>
        </div>
        
        <div className="bg-amber-50 px-4 py-2 rounded-2xl border border-amber-100 flex items-center gap-3 shrink-0">
          <div className="p-1.5 bg-amber-500 rounded-lg text-white">
            <TrendingUp size={14} />
          </div>
          <div>
            <p className="text-[9px] font-black text-amber-600 uppercase tracking-widest">Market Alert: Wheat MSP</p>
            <p className="text-[11px] font-bold text-amber-900">₹ 2,275/qntl <span className="text-[9px] text-amber-600">↑ 5.2%</span></p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link to="/dashboard/weather">
          <StatsCard title="Soil Moisture" value={`${stats.moisture}%`} color="text-blue-600" progress={42} sub="Dynamic Threshold: 35-55%" />
        </Link>
        <Link to="/dashboard/schedule">
          <StatsCard title="Irrigation Status" value="Autonomous" color="text-emerald-600" sub="AI Overide: Enabled" />
        </Link>
        <Link to="/dashboard/map">
          <StatsCard title="NDVI Index" value={stats.avgNdvi.toString()} color="text-green-700" sub="↑ 4% vs last week" isNDVI />
        </Link>
        <Link to="/dashboard/budget">
          <StatsCard title="Water Usage" value={`${stats.waterUsage}L`} color="text-slate-800" sub="Saved 420L this week" isSavings />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Performance Graph */}
          <section className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-black text-slate-800 tracking-tight">System Analytics</h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Daily Usage vs AI Recommendations</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Actual Usage</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Yield Optima</span>
                </div>
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorSaved" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                  />
                  <Area type="monotone" dataKey="usage" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorUsage)" />
                  <Area type="monotone" dataKey="saved" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorSaved)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* NDVI Map Section */}
          <section className="bg-white rounded-[32px] border border-slate-100 overflow-hidden shadow-sm flex flex-col h-[520px] group/card">
            <div className="p-8 border-b border-slate-50 flex items-center justify-between">
              <Link to="/dashboard/map" className="flex items-center gap-3 hover:text-emerald-600 transition-colors">
                <div className="p-2 bg-emerald-50 rounded-xl">
                  <MapIcon size={20} className="text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-black text-slate-800 tracking-tight">Live Satellite Field View</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Updated 15 mins ago via Sentinel-2</p>
                </div>
                <ChevronRight size={18} className="text-slate-300 group-hover/card:translate-x-1 transition-transform" />
              </Link>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-black rounded-lg uppercase tracking-wider">
                  Health Index: 92%
                </span>
              </div>
            </div>
            <div className="flex-1 relative bg-slate-50">
              <NDVIMap />
            </div>
          </section>
        </div>

        <div className="space-y-6">
          {/* Smart Savings Card */}
          <section className="bg-emerald-600 rounded-[32px] p-8 text-white relative overflow-hidden shadow-xl shadow-emerald-100/50">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl -mr-16 -mt-16" />
            <Zap className="text-emerald-300 mb-6" size={32} />
            <h3 className="text-2xl font-black tracking-tight mb-2">Sustainable Boost</h3>
            <p className="text-emerald-100 text-sm font-medium mb-8">You saved enough water this month to fill 12 Olympic pools. Great for the planet!</p>
            <div className="flex items-center gap-4">
              <div className="flex-1 bg-white/10 h-2 rounded-full overflow-hidden">
                <div className="bg-white h-full w-[78%]" />
              </div>
              <span className="text-sm font-black tracking-tighter">78% Goal</span>
            </div>
          </section>

          {/* Weather Advisor */}
          <section className="bg-white rounded-[32px] border border-slate-100 p-8 shadow-sm group/card">
            <Link to="/dashboard/weather" className="flex items-center justify-between mb-6 hover:text-emerald-600 transition-colors">
              <div className="flex items-center gap-3">
                <Droplets size={20} className="text-blue-500" />
                <h3 className="font-black text-slate-800 tracking-tight">Smart Advisor</h3>
              </div>
              <ChevronRight size={18} className="text-slate-300 group-hover/card:translate-x-1 transition-transform" />
            </Link>
            <WeatherAdvisor />
          </section>

            {/* AI Alerts */}
            <Link to="/dashboard/voice" className="block transform hover:scale-[1.01] transition-all">
              <section className="bg-white rounded-[32px] border border-slate-100 p-8 shadow-sm group/card h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3 text-slate-800">
                    <Bell className="text-red-500" size={20} />
                    <h3 className="font-black tracking-tight">{t('alerts')}</h3>
                  </div>
                  <ChevronRight size={18} className="text-slate-300 group-hover/card:translate-x-1 transition-transform" />
                </div>
                <div className="space-y-4">
                  <AlertItem 
                    type="critical" 
                    title="Early Blight Risk High" 
                    desc="Humidity peaks detected. Spray preventive fungicides."
                    time="NOW"
                  />
                  <AlertItem 
                    type="warning" 
                    title="Water Runoff Predicted" 
                    desc="Heavy loam saturation in Sector D. Skip next cycle."
                    time="2H AGO"
                  />
                </div>
              </section>
            </Link>

            {/* Language & Support Quick Access */}
            <div className="grid grid-cols-2 gap-4">
              <Link to="/dashboard/settings/language" className="bg-emerald-50 p-6 rounded-[32px] border border-emerald-100 group hover:bg-emerald-600 hover:text-white transition-all cursor-pointer">
                <div className="bg-white p-2 rounded-xl border border-emerald-100 w-fit mb-3 group-hover:bg-emerald-500 group-hover:border-emerald-400">
                  <Languages size={18} className="text-emerald-600 group-hover:text-white" />
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Regional</p>
                <h4 className="text-sm font-black whitespace-nowrap">{t('language')}</h4>
              </Link>
              <Link to="/dashboard/help" className="bg-slate-900 p-6 rounded-[32px] border border-slate-800 group hover:bg-black transition-all cursor-pointer">
                <div className="bg-white/10 p-2 rounded-xl w-fit mb-3 group-hover:bg-white/20 transition-colors">
                  <HelpCircle size={18} className="text-white" />
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Support</p>
                <h4 className="text-sm font-black text-white whitespace-nowrap">{t('help_center')}</h4>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
}

function StatsCard({ title, value, color, progress, sub, isNDVI, isSavings }: any) {
  return (
    <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
      <div className="flex justify-between items-start mb-4">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{title}</p>
        {isNDVI && <Leaf size={16} className="text-emerald-500" />}
        {isSavings && <Droplets size={16} className="text-blue-500" />}
      </div>
      <p className={cn("text-4xl font-black tracking-tighter mb-1", color)}>{value}</p>
      {progress !== undefined && (
        <div className="mt-4 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={cn("h-full", color.replace('text-', 'bg-'))}
          ></motion.div>
        </div>
      )}
      <p className="text-[10px] text-slate-400 font-bold mt-4 uppercase tracking-tighter">{sub}</p>
    </div>
  );
}

function AlertItem({ type, title, desc, time }: any) {
  return (
    <div className={cn(
      "flex flex-col p-4 border rounded-2xl transition-all cursor-pointer hover:scale-[1.02]",
      type === 'critical' ? "bg-red-50 border-red-100" : "bg-slate-50 border-slate-100"
    )}>
      <div className="flex items-center justify-between mb-2">
        <div className={cn("px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-widest", type === 'critical' ? "bg-red-500 text-white" : "bg-amber-400 text-white")}>
          {type === 'critical' ? 'Urgent' : 'Watch'}
        </div>
        <span className="text-[9px] font-black text-slate-400">{time}</span>
      </div>
      <p className="text-sm font-black text-slate-800 mb-1">{title}</p>
      <p className="text-[11px] font-medium text-slate-500 leading-tight">{desc}</p>
    </div>
  );
}
