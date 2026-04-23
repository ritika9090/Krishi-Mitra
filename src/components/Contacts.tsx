import { Phone, Mail, MapPin, Search, Star, MoreHorizontal, UserPlus } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const farmContacts = [
  { id: 1, name: 'Dr. Sarah Chen', role: 'Chief Agronomist', email: 's.chen@agripulse.com', phone: '+1 (555) 012-3456', status: 'Available', type: 'expert' },
  { id: 2, name: 'Mike Rodriguez', role: 'Irrigation Tech', email: 'm.rod@service.com', phone: '+1 (555) 098-7654', status: 'Busy', type: 'maintenance' },
  { id: 3, name: 'Emma Wilson', role: 'Sensor Calibration', email: 'e.wilson@tech.com', phone: '+1 (555) 234-5678', status: 'Away', type: 'maintenance' },
  { id: 4, name: 'Local Supply Co.', role: 'Fertilizer & Seed', email: 'orders@localsupply.com', phone: '+1 (555) 345-6789', status: 'Open', type: 'vendor' },
  { id: 5, name: 'Harriet Ford', role: 'Gov Agriculture Liaison', email: 'h.ford@state.gov', phone: '+1 (555) 456-7890', status: 'Available', type: 'admin' },
];

export default function Contacts() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Farm Network</h2>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">Personnel & External Partners</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search contacts..."
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-medium w-64 shadow-sm"
            />
          </div>
          <button className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl font-bold text-sm hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100">
            <UserPlus size={18} />
            NEW CONTACT
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {farmContacts.map((contact, i) => (
          <motion.div
            key={contact.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 border border-slate-100 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                  <span className="text-xl font-bold">
                    {contact.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{contact.name}</h4>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{contact.role}</p>
                </div>
              </div>
              <button className="text-slate-300 hover:text-slate-600 transition-colors p-1">
                <MoreHorizontal size={20} />
              </button>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-slate-500 hover:text-emerald-600 transition-colors cursor-pointer group/item">
                <div className="p-2 bg-slate-50 rounded-lg group-hover/item:bg-emerald-50">
                  <Phone size={14} />
                </div>
                <span className="text-xs font-semibold">{contact.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-500 hover:text-emerald-600 transition-colors cursor-pointer group/item">
                <div className="p-2 bg-slate-50 rounded-lg group-hover/item:bg-emerald-50">
                  <Mail size={14} />
                </div>
                <span className="text-xs font-semibold truncate">{contact.email}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-5 border-t border-slate-50">
              <div className="flex items-center gap-2">
                <div className={cn(
                  "w-2 h-2 rounded-full",
                  contact.status === 'Available' ? "bg-emerald-500" : 
                  contact.status === 'Busy' ? "bg-red-500" : "bg-slate-300"
                )} />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{contact.status}</span>
              </div>
              <div className="flex gap-2">
                <button className="p-2 text-slate-300 hover:text-amber-500 transition-colors">
                  <Star size={16} />
                </button>
                <button className="px-4 py-1.5 bg-slate-900 text-white text-[10px] font-bold rounded-lg hover:bg-black transition-all uppercase tracking-widest">
                  Connect
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
