import React, { useState, useEffect, useMemo } from 'react';
import { Match, Bet, UserState } from './types';
import { getMatches, getLiveScores } from './services/sportsApi';
import MatchCard from './components/MatchCard';
import BetSlip from './components/BetSlip';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
// Fix: Added missing icon imports from lucide-react
import { Activity, Zap } from 'lucide-react';

const App: React.FC = () => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [view, setView] = useState<'live' | 'upcoming'>('upcoming');
  const [loading, setLoading] = useState(true);
  const [bets, setBets] = useState<Bet[]>([]);
  const [user, setUser] = useState<UserState>({ balance: 5000, activeBets: [] });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (view === 'upcoming') {
          const today = new Date().toISOString().split('T')[0];
          const nextWeek = new Date();
          nextWeek.setDate(nextWeek.getDate() + 7);
          const to = nextWeek.toISOString().split('T')[0];
          const data = await getMatches(today, to);
          setMatches(data);
        } else {
          const data = await getLiveScores();
          setMatches(data);
        }
      } catch (err) {
        console.error("Failed to load sports data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [view]);

  const filteredMatches = useMemo(() => {
    return matches.filter(m => 
      m.event_home_team.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.event_away_team.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.league_name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [matches, searchQuery]);

  const addBet = (match: Match, selection: 'home' | 'draw' | 'away', odds: number) => {
    const existingIndex = bets.findIndex(b => b.matchId === match.event_key && b.selection === selection);
    if (existingIndex > -1) {
      alert("You already have this selection in your slip.");
      return;
    }
    
    const newBet: Bet = {
      matchId: match.event_key,
      matchName: `${match.event_home_team} vs ${match.event_away_team}`,
      selection,
      odds,
      stake: 100 // Professional default stake
    };
    setBets([...bets, newBet]);
  };

  const removeBet = (index: number) => {
    setBets(prev => prev.filter((_, i) => i !== index));
  };

  const updateStake = (index: number, stake: number) => {
    const newBets = [...bets];
    newBets[index].stake = Math.max(0, stake);
    setBets(newBets);
  };

  const placeBets = () => {
    const totalStake = bets.reduce((acc, b) => acc + b.stake, 0);
    if (user.balance >= totalStake) {
      setUser(prev => ({
        ...prev,
        balance: prev.balance - totalStake,
        activeBets: [...prev.activeBets, ...bets]
      }));
      setBets([]);
      // A more professional notification would be better, but keeping it simple for now
      const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2012/2012-preview.mp3');
      audio.play().catch(() => {});
      alert("Success! Your bets have been placed in the market.");
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans selection:bg-blue-500/30">
      <Sidebar 
        view={view} 
        setView={setView} 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        balance={user.balance}
      />

      <main className="flex-1 flex flex-col min-w-0 bg-slate-950 relative">
        <Header 
          searchQuery={searchQuery} 
          setSearchQuery={setSearchQuery} 
          onMenuClick={() => setIsSidebarOpen(true)} 
        />

        <div className="flex-1 overflow-y-auto p-6 lg:p-12 scroll-smooth">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full">
                    <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.2em]">Global Markets</span>
                  </div>
                  {view === 'live' && (
                    <div className="flex items-center gap-2 px-3 py-1 bg-rose-500/10 border border-rose-500/20 rounded-full animate-pulse">
                      <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
                      <span className="text-[10px] font-black text-rose-500 uppercase tracking-[0.2em]">Live Tracking</span>
                    </div>
                  )}
                </div>
                <h2 className="text-5xl font-black text-white tracking-tighter leading-tight uppercase italic italic-shorthand">
                  {view === 'upcoming' ? 'Upcoming' : 'Live'} <span className="text-blue-500">Action</span>
                </h2>
                <p className="text-slate-500 text-sm max-w-xl font-medium leading-relaxed">
                  Analyze performance metrics and historical data using our proprietary Gemini AI engine. 
                  Place your stakes with precision and confidence.
                </p>
              </div>
              
              <div className="inline-flex p-1.5 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl">
                <button 
                  onClick={() => setView('upcoming')}
                  className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${view === 'upcoming' ? 'bg-slate-800 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  Featured
                </button>
                <button 
                  onClick={() => setView('live')}
                  className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${view === 'live' ? 'bg-slate-800 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  Live TV
                </button>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="bg-slate-900/40 h-[400px] rounded-3xl border border-slate-800/60 animate-pulse"></div>
                ))}
              </div>
            ) : filteredMatches.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-8 pb-12">
                {filteredMatches.map(match => (
                  <MatchCard 
                    key={match.event_key} 
                    match={match} 
                    onPlaceBet={(sel, odds) => addBet(match, sel, odds)}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-32 bg-slate-900/20 rounded-[40px] border border-dashed border-slate-800/60">
                 <div className="w-24 h-24 bg-slate-900 rounded-[32px] flex items-center justify-center mb-6 border border-slate-800 shadow-2xl">
                   {/* Fix: Using imported Activity icon */}
                   <Activity className="w-10 h-10 text-slate-700" />
                 </div>
                 <h3 className="text-2xl font-black text-white mb-2 uppercase italic tracking-tight">No Events Tracked</h3>
                 <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">Adjust your filters or check back later</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <aside className="hidden xl:block">
        <BetSlip 
          bets={bets} 
          onRemoveBet={removeBet} 
          onUpdateStake={updateStake}
          onPlaceAll={placeBets}
          balance={user.balance}
        />
      </aside>

      {/* Floating Action Button for Mobile Bet Slip */}
      {bets.length > 0 && (
        <div className="xl:hidden fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-in fade-in zoom-in slide-in-from-bottom-10">
          <button 
            onClick={() => {/* Open Mobile Modal */}} 
            className="flex items-center gap-3 bg-emerald-500 text-slate-950 px-8 py-4 rounded-full shadow-2xl shadow-emerald-500/40 font-black uppercase tracking-[0.2em] text-xs hover:scale-105 transition-transform"
          >
            {/* Fix: Using imported Zap icon */}
            <Zap className="w-4 h-4 fill-slate-950" />
            Check Slip ({bets.length})
          </button>
        </div>
      )}
    </div>
  );
};

export default App;