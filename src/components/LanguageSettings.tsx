import { useTranslation } from 'react-i18next';
import { Languages, Check, Globe } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const languages = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'mr', name: 'Marathi', native: 'मराठी' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
];

export default function LanguageSettings() {
  const { i18n, t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white rounded-[40px] p-10 border border-slate-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
          <Globe size={180} className="text-emerald-900" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center">
              <Languages size={28} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">{t('language')} Settings</h2>
              <p className="text-sm text-slate-500 font-medium uppercase tracking-widest mt-1">Select your preferred regional language</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => i18n.changeLanguage(lang.code)}
                className={cn(
                  "p-6 rounded-[32px] border transition-all flex flex-col items-start gap-4 group relative",
                  i18n.language === lang.code 
                    ? "bg-emerald-600 border-emerald-600 text-white shadow-xl shadow-emerald-200" 
                    : "bg-white border-slate-100 text-slate-900 hover:border-emerald-200"
                )}
              >
                {i18n.language === lang.code && (
                  <motion.div 
                    layoutId="active-check"
                    className="absolute top-6 right-6"
                  >
                    <div className="bg-white/20 p-1 rounded-full backdrop-blur-sm">
                      <Check size={16} />
                    </div>
                  </motion.div>
                )}
                
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm",
                  i18n.language === lang.code ? "bg-white/20" : "bg-slate-100 text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-600"
                )}>
                  {lang.code.toUpperCase()}
                </div>
                
                <div className="text-left">
                  <p className={cn("text-lg font-black tracking-tight", i18n.language === lang.code ? "text-white" : "text-slate-900")}>
                    {lang.native}
                  </p>
                  <p className={cn("text-[10px] font-black uppercase tracking-widest opacity-60", i18n.language === lang.code ? "text-emerald-50" : "text-slate-400")}>
                    {lang.name}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-12 p-8 bg-slate-50 rounded-[32px] border border-slate-100">
             <div className="flex items-start gap-4">
                <div className="p-2 bg-white rounded-lg border border-slate-200 mt-1">
                   <Globe size={16} className="text-slate-500" />
                </div>
                <div>
                   <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-1">Global Support</h4>
                   <p className="text-xs text-slate-500 font-medium leading-relaxed">
                     Changing your language will update all interface labels, alerts, and AI advisory notes to help you manage your farm better in your native tongue.
                   </p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
