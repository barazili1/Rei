
import React, { useState } from 'react';
import { Match, PredictionResult } from '../types';
import { Brain, Clock, ChevronRight, Info } from 'lucide-react';
import { getMatchPrediction } from '../services/geminiService';

interface MatchCardProps {
  match: Match;
  onPlaceBet: (selection: 'home' | 'draw' | 'away', odds: number) => void;
}

const MatchCard: React.FC<MatchCardProps> = ({ match, onPlaceBet }) => {
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const handleAiAnalysis = async () => {
    if (prediction) return;
    setLoadingAi(true);
    const result = await getMatchPrediction(match);
    setPrediction(result);
    setLoadingAi(false);
  };

  return (
    <div className="bg-slate-900/40 border border-slate-800/60 rounded-3xl p-6 hover:border-blue-500/40 transition-all duration-500 group hover:shadow-2xl hover:shadow-blue-900/20 backdrop-blur-sm relative overflow-hidden">
      <div className="flex justify-between items-start mb-6">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-black text-blue-500 bg-blue-500/10 px-2.5 py-1 rounded-full uppercase tracking-[0.2em]">
            {match.league_name}
          </span>
          <div className="flex items-center gap-1.5 text-slate-500 text-[10px] font-bold mt-1">
            <Clock className="w-3 h-3" />
            <span>{match.event_time} • {match.event_date}</span>
          </div>
        </div>
        <button className="text-slate-600 hover:text-slate-400 transition-colors">
          <Info className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center justify-between gap-4 mb-8">
        <div className="flex flex-col items-center text-center flex-1">
          <div className="w-16 h-16 bg-slate-800 rounded-2xl mb-3 flex items-center justify-center p-3 border border-slate-700/50 group-hover:scale-105 transition-transform">
            {match.home_team_logo ? (
              <img src={match.home_team_logo} alt={match.event_home_team} className="w-full h-full object-contain filter drop-shadow-md" />
            ) : (
              <span className="text-2xl font-black text-white">{match.event_home_team[0]}</span>
            )}
          </div>
          <h3 className="text-xs font-black text-slate-200 uppercase tracking-tight line-clamp-2 h-8 leading-tight">{match.event_home_team}</h3>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="px-3 py-1 bg-slate-800 rounded-lg text-[10px] font-black text-slate-500 uppercase tracking-widest border border-slate-700/50">VS</div>
          {match.event_status === 'Finished' ? (
            <div className="text-2xl font-black text-white bg-slate-800/50 px-3 py-1 rounded-xl">{match.event_final_result}</div>
          ) : (
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-rose-500/10 border border-rose-500/20">
              <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse"></span>
              <span className="text-[8px] font-black text-rose-500 uppercase">Live</span>
            </div>
          )}
        </div>

        <div className="flex flex-col items-center text-center flex-1">
          <div className="w-16 h-16 bg-slate-800 rounded-2xl mb-3 flex items-center justify-center p-3 border border-slate-700/50 group-hover:scale-105 transition-transform">
             {match.away_team_logo ? (
              <img src={match.away_team_logo} alt={match.event_away_team} className="w-full h-full object-contain filter drop-shadow-md" />
            ) : (
              <span className="text-2xl font-black text-white">{match.event_away_team[0]}</span>
            )}
          </div>
          <h3 className="text-xs font-black text-slate-200 uppercase tracking-tight line-clamp-2 h-8 leading-tight">{match.event_away_team}</h3>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5 mb-6">
        {[
          { label: '1', key: 'home_win' as const, type: 'home' as const },
          { label: 'X', key: 'draw' as const, type: 'draw' as const },
          { label: '2', key: 'away_win' as const, type: 'away' as const }
        ].map((odd) => (
          <button 
            key={odd.label}
            onClick={() => onPlaceBet(odd.type, match.odds?.[odd.key] || 1.0)}
            className="group/btn bg-slate-800/40 border border-slate-700/50 hover:border-emerald-500/50 hover:bg-emerald-500/10 py-3 rounded-2xl transition-all active:scale-95 flex flex-col items-center"
          >
            <span className="text-[10px] text-slate-500 font-bold group-hover/btn:text-emerald-500 transition-colors uppercase">{odd.label}</span>
            <span className="text-sm font-black text-white group-hover/btn:text-emerald-400">{match.odds?.[odd.key]}</span>
          </button>
        ))}
      </div>

      <div className="pt-5 border-t border-slate-800/50">
        {!prediction ? (
          <button 
            onClick={handleAiAnalysis}
            disabled={loadingAi}
            className="w-full py-4 flex items-center justify-center gap-3 bg-blue-600/10 hover:bg-blue-600 text-blue-500 hover:text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all disabled:opacity-50 group/ai border border-blue-500/20"
          >
            {loadingAi ? (
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Analyzing Data...
              </div>
            ) : (
              <>
                <Brain className="w-4 h-4 group-hover/ai:rotate-12 transition-transform" />
                Get Smart Analysis
                <ChevronRight className="w-3 h-3 opacity-0 group-hover/ai:opacity-100 transition-all translate-x-[-4px] group-hover/ai:translate-x-0" />
              </>
            )}
          </button>
        ) : (
          <div className="bg-slate-950/50 rounded-2xl p-4 border border-blue-500/20 animate-in fade-in slide-in-from-bottom-2 duration-700">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Brain className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">AI Verdict</span>
              </div>
              <span className="text-[10px] font-bold text-slate-500">Confidence: {prediction.confidence}%</span>
            </div>
            
            <div className="flex gap-1 h-1.5 rounded-full overflow-hidden mb-4 bg-slate-800">
              <div style={{ width: `${prediction.homeWinProb}%` }} className="bg-blue-500 h-full transition-all duration-1000"></div>
              <div style={{ width: `${prediction.drawProb}%` }} className="bg-slate-600 h-full transition-all duration-1000"></div>
              <div style={{ width: `${prediction.awayWinProb}%` }} className="bg-emerald-500 h-full transition-all duration-1000"></div>
            </div>

            <p className="text-[10px] text-slate-400 italic leading-relaxed line-clamp-3">
              "{prediction.analysis}"
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MatchCard;
