import { Shield, Target } from 'lucide-react';
import { motion } from 'motion/react';

const RECENT_MATCHES = [
  {
    id: '1',
    team1: "Rampur Smashers",
    team2: "Green Hill FC",
    score1: 25,
    score2: 21,
    sport: "Volleyball",
    date: "Yesterday"
  },
  {
    id: '2',
    team1: "Titans CC",
    team2: "Red Devils",
    score1: 142,
    score2: 120,
    sport: "Cricket",
    date: "2 days ago"
  }
];

export default function ScoreWall() {
  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Score Wall</h2>
        <div className="w-10 h-1 bg-brand-green/20 rounded-full" />
      </div>

      <div className="space-y-4">
        {RECENT_MATCHES.map((match) => (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            key={match.id}
            className="bg-brand-card border border-white/5 rounded-3xl p-1 overflow-hidden shadow-lg shadow-black/20"
          >
            <div className="bg-brand-input/40 p-4 rounded-t-[calc(1.5rem+4px)]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{match.sport}</span>
                <span className="text-[10px] font-bold text-brand-green uppercase">{match.date}</span>
              </div>
              
              <div className="flex items-center justify-between px-4">
                <div className="flex flex-col items-center gap-2 flex-1">
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-gray-400">
                    <Shield size={24} />
                  </div>
                  <span className="text-xs font-bold text-center h-8 leading-tight">{match.team1}</span>
                  <span className="text-3xl font-display font-black italic">{match.score1}</span>
                </div>

                <div className="flex flex-col items-center justify-center px-4 self-center">
                  <span className="text-sm font-black text-white/20 italic">VS</span>
                </div>

                <div className="flex flex-col items-center gap-2 flex-1">
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-gray-400">
                    <Target size={24} />
                  </div>
                  <span className="text-xs font-bold text-center h-8 leading-tight">{match.team2}</span>
                  <span className="text-3xl font-display font-black italic">{match.score2}</span>
                </div>
              </div>
            </div>
            
            <div className="p-3 bg-brand-input/20 text-center">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                Winner: {match.score1 > match.score2 ? match.team1 : match.team2}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
