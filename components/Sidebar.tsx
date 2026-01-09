
import React from 'react';
import { LayoutDashboard, Activity, Trophy, Wallet, Settings, X, History, TrendingUp } from 'lucide-react';

interface SidebarProps {
  view: 'live' | 'upcoming';
  setView: (view: 'live' | 'upcoming') => void;
  isOpen: boolean;
  onClose: () => void;
  balance: number;
}

const Sidebar: React.FC<SidebarProps> = ({ view, setView, isOpen, onClose, balance }) => {
  const navItems = [
    { id: 'upcoming', label: 'Dashboard', icon: LayoutDashboard, color: 'text-blue-400' },
    { id: 'live', label: 'Live Events', icon: Activity, color: 'text-rose-400' },
    { id: 'leagues', label: 'Top Leagues', icon: Trophy, color: 'text-amber-400' },
    { id: 'history', label: 'Bet History', icon: History, color: 'text-purple-400' },
    { id: 'trends', label: 'Market Trends', icon: TrendingUp, color: 'text-emerald-400' },
  ];

  return (
    <aside className={`fixed lg:static z-50 inset-y-0 left-0 w-72 bg-slate-950 border-r border-slate-800/60 transition-transform duration-500 ease-in-out transform ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
      <div className="p-8 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/40 group-hover:scale-110 transition-transform">
            <span className="text-xl font-black text-white italic">E</span>
          </div>
          <h1 className="text-2xl font-black tracking-tighter text-white uppercase italic">Elite<span className="text-blue-500">Bet</span></h1>
        </div>
        <button onClick={onClose} className="lg:hidden p-2 text-slate-500 hover:text-white"><X className="w-6 h-6"/></button>
      </div>

      <div className="px-6 py-4">
        <div className="bg-slate-900/50 rounded-2xl p-5 border border-slate-800/50 backdrop-blur-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/10 rounded-full -mr-8 -mt-8 blur-2xl group-hover:bg-blue-600/20 transition-all"></div>
          <div className="flex items-center gap-2 mb-1 text-slate-500">
            <Wallet className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Available Wallet</span>
          </div>
          <div className="text-2xl font-black text-white tracking-tight">${balance.toLocaleString()}</div>
          <button className="mt-3 w-full py-2 bg-blue-600/10 hover:bg-blue-600 text-blue-400 hover:text-white text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all border border-blue-500/20">
            Deposit Funds
          </button>
        </div>
      </div>

      <nav className="mt-4 px-4 space-y-1">
        {navItems.map((item) => (
          <button 
            key={item.id}
            onClick={() => (item.id === 'upcoming' || item.id === 'live') && setView(item.id as any)} 
            className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-300 group ${
              view === item.id ? 'bg-slate-900 text-white border border-slate-800 shadow-xl' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-900/30'
            }`}
          >
            <div className="flex items-center gap-3">
              <item.icon className={`w-5 h-5 ${view === item.id ? item.color : 'text-slate-500 group-hover:text-slate-300'}`} />
              <span className="font-bold text-sm">{item.label}</span>
            </div>
            {item.id === 'live' && <span className="w-2 h-2 bg-rose-500 rounded-full animate-ping"></span>}
          </button>
        ))}
      </nav>

      <div className="absolute bottom-8 left-6 right-6 pt-6 border-t border-slate-800/50">
         <button className="w-full flex items-center gap-3 text-slate-500 hover:text-white text-sm font-semibold transition-colors">
           <Settings className="w-5 h-5" />
           <span>System Config</span>
         </button>
      </div>
    </aside>
  );
};

export default Sidebar;
