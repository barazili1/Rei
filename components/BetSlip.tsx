
import React from 'react';
import { Bet } from '../types';
import { Trash2, AlertCircle, ShoppingCart, Zap } from 'lucide-react';

interface BetSlipProps {
  bets: Bet[];
  onRemoveBet: (index: number) => void;
  onUpdateStake: (index: number, stake: number) => void;
  onPlaceAll: () => void;
  balance: number;
}

const BetSlip: React.FC<BetSlipProps> = ({ bets, onRemoveBet, onUpdateStake, onPlaceAll, balance }) => {
  const totalOdds = bets.reduce((acc, bet) => acc * bet.odds, 1);
  const totalStake = bets.reduce((acc, bet) => acc + bet.stake, 0);
  const potentialReturn = (totalStake * totalOdds).toFixed(2);

  return (
    <div className="bg-slate-950 border-l border-slate-800/60 w-full lg:w-[360px] h-full flex flex-col shadow-2xl relative">
      <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-950/80 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
            <ShoppingCart className="w-4 h-4 text-emerald-500" />
          </div>
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-white">Your Betslip</h2>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 font-black border border-blue-500/20 uppercase tracking-tighter">
            {bets.length} Picks
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {bets.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 bg-slate-900 rounded-3xl flex items-center justify-center border border-slate-800">
               <AlertCircle className="w-8 h-8 text-slate-700" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-400">Your slip is empty</p>
              <p className="text-[10px] text-slate-600 mt-1 uppercase tracking-widest">Select odds to start betting</p>
            </div>
          </div>
        ) : (
          bets.map((bet, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800/60 rounded-2xl p-4 relative group hover:border-blue-500/30 transition-all shadow-lg animate-in fade-in slide-in-from-right-4">
              <button 
                onClick={() => onRemoveBet(idx)}
                className="absolute top-4 right-4 text-slate-600 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              
              <div className="pr-8 mb-4">
                <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-1">Pick: {bet.selection.toUpperCase()}</p>
                <h4 className="text-xs font-bold text-white line-clamp-1">{bet.matchName}</h4>
              </div>

              <div className="flex justify-between items-end gap-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1 font-bold uppercase tracking-tight">
                    <span>Stake ($)</span>
                    <span className="text-white">Odds: {bet.odds.toFixed(2)}</span>
                  </div>
                  <input 
                    type="number"
                    min="1"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm font-black text-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
                    value={bet.stake}
                    onChange={(e) => onUpdateStake(idx, Number(e.target.value))}
                  />
                </div>
                <div className="text-right">
                   <div className="text-[10px] text-slate-500 font-bold uppercase mb-1">Return</div>
                   <div className="text-sm font-black text-emerald-400 tracking-tight">
                     ${(bet.stake * bet.odds).toFixed(2)}
                   </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {bets.length > 0 && (
        <div className="p-6 bg-slate-900/80 border-t border-slate-800 space-y-6 backdrop-blur-xl">
          <div className="space-y-3">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-500 uppercase tracking-widest">Combined Odds</span>
              <div className="flex items-center gap-1.5">
                <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
                <span className="text-white">{totalOdds.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-500 uppercase tracking-widest">Total Investment</span>
              <span className="text-white">${totalStake.toLocaleString()}</span>
            </div>
            <div className="pt-4 border-t border-slate-800">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-black text-slate-100 uppercase tracking-[0.2em]">Est. Payout</span>
                <span className="text-3xl font-black text-emerald-400 tracking-tighter shadow-emerald-500/20 drop-shadow-lg">
                  ${potentialReturn}
                </span>
              </div>
            </div>
          </div>

          <button 
            onClick={onPlaceAll}
            disabled={totalStake > balance}
            className={`w-full py-5 rounded-2xl text-xs font-black uppercase tracking-[0.3em] transition-all relative overflow-hidden group/btn ${
              totalStake > balance 
              ? 'bg-slate-800 text-slate-600 cursor-not-allowed opacity-50' 
              : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-xl shadow-emerald-500/20 active:scale-95'
            }`}
          >
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
            {totalStake > balance ? 'Insufficient Balance' : 'Confirm & Place Bets'}
          </button>
        </div>
      )}
    </div>
  );
};

export default BetSlip;
