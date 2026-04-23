import { useState } from 'react';
import { Phone, Mail, MessageSquare, MapPin, Globe, ExternalLink, HelpCircle, FileText, Shield, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export default function HelpContact() {
  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-black text-slate-900 tracking-tight">How can we help?</h2>
        <p className="text-lg font-medium text-slate-500">24/7 Support for Indian Farmers. We are here to help you grow more with less.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ContactCard 
          icon={<Phone className="text-emerald-500" />} 
          title="Toll Free Support" 
          value="1800-420-6969" 
          sub="Available in 12 languages"
        />
        <ContactCard 
          icon={<Mail className="text-blue-500" />} 
          title="Email Support" 
          value="support@krishimitra.in" 
          sub="Response within 2 hours"
        />
        <ContactCard 
          icon={<MapPin className="text-red-500" />} 
          title="Field Office" 
          value="Krishi Bhavan, New Delhi" 
          sub="Visit our experience center"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8">
        <div className="space-y-8">
          <h3 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
             <HelpCircle className="text-emerald-600" />
             Frequently Asked Questions
          </h3>
          <div className="space-y-4">
            <FaqItem 
              q="How does the AI predict irrigation needs?" 
              a="We combine real-time satellite NDVI data from Sentinel-2 with hyper-local weather forecasts and soil moisture sensors to calculate the exact evapotranspiration rate of your field."
            />
            <FaqItem 
              q="Can I use the app without internet?" 
              a="Yes! Krishi Mitra has an Offline Mode. Basic dashboards and your existing irrigation schedules work perfectly without data. Updates sync once you're back online."
            />
            <FaqItem 
              q="Is my farm data safe and private?" 
              a="Your data is yours. We use bank-grade encryption to ensure that only you can access your farm's health data and history."
            />
          </div>
        </div>

        <div className="bg-slate-900 rounded-[40px] p-10 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[80px] rounded-full -mr-32 -mt-32" />
          <h3 className="text-2xl font-black mb-6">Partnership & Advocacy</h3>
          <p className="text-slate-400 text-sm font-medium mb-8 leading-relaxed">
            Krishi Mitra is supported by the Ministry of Agriculture and Farmers Welfare. We work directly with local FPOs and cooperatives to bring digital transformation to small-holder farms.
          </p>
          <div className="space-y-4">
            <LinkItem icon={<Globe size={18}/>} label="Ministry Website" url="https://agricoop.nic.in" />
            <LinkItem icon={<FileText size={18}/>} label="Agro-Policy 2026" url="#" />
            <LinkItem icon={<Shield size={18}/>} label="Privacy Commitment" url="#" />
          </div>
          <div className="mt-12 flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shrink-0">
               <Info size={20} />
            </div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-normal">
              For immediate emergency assistance related to pesticide exposure or crop failure, call the National Helpline.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactCard({ icon, title, value, sub }: any) {
  return (
    <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm text-center space-y-3 group hover:shadow-xl transition-all">
      <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div>
        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{title}</p>
        <p className="text-lg sm:text-xl md:text-2xl font-black text-slate-900 mt-1 tracking-tight break-all">
          {value}
        </p>
        <p className="text-xs font-medium text-slate-500 mt-1">{sub}</p>
      </div>
    </div>
  );
}

function FaqItem({ q, a }: any) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
      <button 
        onClick={() => setOpen(!open)}
        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
      >
        <span className="font-black text-slate-800 text-sm tracking-tight">{q}</span>
        <div className={cn("transition-transform", open ? "rotate-180" : "")}>
          <HelpCircle size={18} className="text-slate-400" />
        </div>
      </button>
      {open && (
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100">
          <p className="text-sm font-medium text-slate-600 leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

function LinkItem({ icon, label, url }: any) {
  return (
    <a href={url} className="flex items-center justify-between group hover:text-emerald-400 transition-colors">
      <div className="flex items-center gap-3">
        <div className="text-slate-500 group-hover:text-emerald-400">{icon}</div>
        <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
      </div>
      <ExternalLink size={14} className="text-slate-700 opacity-0 group-hover:opacity-100 transition-opacity" />
    </a>
  );
}
