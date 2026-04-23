import { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Layout, LogOut, Loader2, Languages, Droplets, Map as MapIcon, CloudSun, History, Bell, ChevronRight, Menu, User as UserIcon, Mic, BookUser } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { User } from './types';
import { cn } from './lib/utils';
import Dashboard from './components/Dashboard';
import Login from './components/Auth';
import NDVIMap from './components/NDVIMap';
import WeatherAdvisor from './components/WeatherAdvisor';
import IrrigationHistory from './components/IrrigationHistory';
import VoiceAssistant from './components/VoiceAssistant';
import Contacts from './components/Contacts';
import CropInsights from './components/CropInsights';
import AutoScheduling from './components/AutoScheduling';
import DiseaseDetection from './components/DiseaseDetection';
import WaterBudget from './components/WaterBudget';
import HelpContact from './components/HelpContact';
import FloatingMitra from './components/FloatingMitra';
import LanguageSettings from './components/LanguageSettings';
import { Sprout, Clock, Bug, Wallet, HelpCircle, PhoneCall } from 'lucide-react';

interface AuthContextType {
  user: User | null;
  login: (token: string, user: User) => void;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { i18n, t } = useTranslation();

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (token: string, user: User) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-slate-50">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      <BrowserRouter>
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
          <Routes>
            <Route 
              path="/login" 
              element={!user ? <Login /> : <Navigate to="/dashboard" />} 
            />
            <Route 
              path="/dashboard/*" 
              element={user ? <DashboardLayout /> : <Navigate to="/login" />} 
            />
            <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthContext.Provider>
  );
}

function DashboardLayout() {
  const { user, logout } = useAuth();
  const { i18n, t } = useTranslation();
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes('map')) return t('ndvi_title');
    if (path.includes('weather')) return t('weather_advisor');
    if (path.includes('history')) return t('history');
    if (path.includes('voice')) return 'AI Voice Assistant';
    if (path.includes('contacts')) return 'Farm Contacts';
    if (path.includes('crops')) return 'Crop Analysis';
    if (path.includes('schedule')) return 'Auto Scheduling';
    if (path.includes('diseases')) return 'Disease Detection';
    if (path.includes('budget')) return 'Water Budget';
    if (path.includes('help')) return 'Help Center';
    if (path.includes('contact')) return 'Contact Support';
    if (path.includes('settings/language')) return 'Language Settings';
    return t('dashboard');
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 256 : 80 }}
        className="bg-white border-r border-slate-200 flex flex-col z-20"
      >
        <div className="p-6 border-b border-slate-100">
          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shrink-0 overflow-hidden shadow-lg shadow-emerald-600/20">
              <img 
                src="/logo_krishi.png" 
                alt="" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  const parent = (e.target as HTMLImageElement).parentElement;
                  if (parent) {
                    parent.innerHTML = '<span class="text-white font-black">KM</span>';
                  }
                }}
              />
            </div>
            {isSidebarOpen && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="font-black tracking-tighter"
              >
                <h1 className="text-lg text-slate-900 leading-none">KRISHI</h1>
                <p className="text-[10px] text-emerald-600 mt-0.5 tracking-[0.2em] uppercase">MITRA</p>
              </motion.div>
            )}
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-2 mt-2 overflow-y-auto scrollbar-hide">
          <div className="px-4 py-2">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{isSidebarOpen ? 'Main Menu' : 'Main'}</p>
            <SidebarLink to="/dashboard" icon={<Layout size={20} />} label={t('dashboard')} isOpen={isSidebarOpen} active={location.pathname === '/dashboard'} />
            <SidebarLink to="/dashboard/crops" icon={<Sprout size={20} />} label={t('my_crops')} isOpen={isSidebarOpen} active={location.pathname === '/dashboard/crops'} />
            <SidebarLink to="/dashboard/map" icon={<MapIcon size={20} />} label={t('ndvi_title')} isOpen={isSidebarOpen} active={location.pathname === '/dashboard/map'} />
            <SidebarLink to="/dashboard/history" icon={<History size={20} />} label={t('history')} isOpen={isSidebarOpen} active={location.pathname === '/dashboard/history'} />
          </div>

          <div className="px-4 py-2 border-t border-slate-50 pt-4">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{isSidebarOpen ? 'AI Tools' : 'AI'}</p>
            <SidebarLink to="/dashboard/diseases" icon={<Bug size={20} />} label={t('disease_spotter')} isOpen={isSidebarOpen} active={location.pathname === '/dashboard/diseases'} />
            <SidebarLink to="/dashboard/budget" icon={<Wallet size={20} />} label={t('water_budget')} isOpen={isSidebarOpen} active={location.pathname === '/dashboard/budget'} />
            <SidebarLink to="/dashboard/weather" icon={<CloudSun size={20} />} label={t('weather_advisor')} isOpen={isSidebarOpen} active={location.pathname === '/dashboard/weather'} />
            <SidebarLink to="/dashboard/schedule" icon={<Clock size={20} />} label={t('schedule')} isOpen={isSidebarOpen} active={location.pathname === '/dashboard/schedule'} />
            <SidebarLink to="/dashboard/voice" icon={<Mic size={20} />} label={t('voice_ai')} isOpen={isSidebarOpen} active={location.pathname === '/dashboard/voice'} />
          </div>

          <div className="px-4 py-2 border-t border-slate-50 pt-4">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{isSidebarOpen ? 'Support & Language' : 'Config'}</p>
            <SidebarLink to="/dashboard/contacts" icon={<BookUser size={20} />} label={t('contacts')} isOpen={isSidebarOpen} active={location.pathname === '/dashboard/contacts'} />
            <SidebarLink to="/dashboard/settings/language" icon={<Languages size={20} />} label={t('language')} isOpen={isSidebarOpen} active={location.pathname === '/dashboard/settings/language'} />
            <SidebarLink to="/dashboard/help" icon={<HelpCircle size={20} />} label={t('help_center')} isOpen={isSidebarOpen} active={location.pathname === '/dashboard/help'} />
            <SidebarLink to="/dashboard/contact" icon={<PhoneCall size={20} />} label={t('contact_us')} isOpen={isSidebarOpen} active={location.pathname === '/dashboard/contact'} />
          </div>
        </nav>

        <div className="p-4 border-t border-slate-100 space-y-2">
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-all"
          >
            <LogOut size={20} />
            {isSidebarOpen && <span className="font-medium">{t('logout')}</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="p-2 text-slate-500 hover:bg-slate-50 rounded-lg lg:hidden"
            >
              <Menu size={20} />
            </button>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">{getPageTitle()}</h2>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Field Overview: Zone B-12</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 flex items-center gap-3">
              <div className="text-right">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Weather Today</p>
                <p className="text-sm font-semibold">32°C Sunny</p>
              </div>
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-500">
                <CloudSun size={20} />
              </div>
            </div>

            <div className="flex items-center gap-3 border-l pl-4 border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="font-bold text-sm">{user?.name}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">System Admin</p>
              </div>
              <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center border-2 border-white shadow-sm text-white font-bold text-sm">
                {user?.name?.charAt(0)}
              </div>
            </div>
          </div>
        </header>

          <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
            <Routes>
              <Route index element={<Dashboard />} />
              <Route path="crops" element={<CropInsights />} />
              <Route path="map" element={<div className="h-[600px] bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm pt-4"><NDVIMap /></div>} />
              <Route path="diseases" element={<DiseaseDetection />} />
              <Route path="budget" element={<WaterBudget />} />
              <Route path="weather" element={<div className="max-w-2xl mx-auto"><WeatherAdvisor /></div>} />
              <Route path="schedule" element={<AutoScheduling />} />
              <Route path="history" element={<div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm"><IrrigationHistory /></div>} />
              <Route path="voice" element={<VoiceAssistant />} />
              <Route path="contacts" element={<Contacts />} />
              <Route path="help" element={<HelpContact />} />
              <Route path="contact" element={<HelpContact />} />
              <Route path="settings/language" element={<LanguageSettings />} />
            </Routes>
          </div>
          <FloatingMitra />
        </main>
    </div>
  );
}

function SidebarLink({ to, icon, label, isOpen, active = false }: { to: string, icon: React.ReactNode, label: string, isOpen: boolean, active?: boolean }) {
  return (
    <Link to={to} className={cn(
      "flex items-center gap-3 px-4 py-2.5 rounded-lg cursor-pointer transition-all duration-200 group",
      active ? "bg-emerald-50 text-emerald-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
    )}>
      <div className={active ? "text-emerald-600" : "text-slate-400 group-hover:text-slate-600"}>
        {icon}
      </div>
      {isOpen && (
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-medium"
        >
          {label}
        </motion.span>
      )}
    </Link>
  );
}
