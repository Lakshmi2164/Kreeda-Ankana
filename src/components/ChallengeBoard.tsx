import { MessageSquare, Share2, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

const CHALLENGES = [
  {
    id: '1',
    team: "Rampur Smashers",
    village: "Rampur",
    sport: "Volleyball",
    message: "Our team is ready for a Volleyball match this Sunday—Who wants to play?",
    time: "2h ago",
    replies: 5
  },
  {
    id: '2',
    team: "Cricket Titans",
    village: "Indira Nagar",
    sport: "Cricket",
    message: "Looking for a T20 friendly match. We have the balls and kits ready!",
    time: "5h ago",
    replies: 2
  }
];

export default function ChallengeBoard() {
  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          Challenges
          <TrendingUp className="text-brand-green" size={20} />
        </h2>
        <button className="text-xs font-bold text-brand-green bg-brand-green/10 px-3 py-1.5 rounded-full">
          My Posts
        </button>
      </div>

      <div className="space-y-4">
        {CHALLENGES.map((challenge) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={challenge.id}
            className="bg-brand-card border border-white/5 rounded-3xl p-5 space-y-4 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-green/20 rounded-full flex items-center justify-center font-bold text-brand-green">
                  {challenge.team[0]}
                </div>
                <div>
                  <h4 className="font-bold text-sm">{challenge.team}</h4>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider">{challenge.village} • {challenge.time}</p>
                </div>
              </div>
              <span className="bg-brand-green text-[10px] font-bold text-white px-2 py-0.5 rounded-md uppercase">
                {challenge.sport}
              </span>
            </div>

            <p className="text-gray-300 text-sm leading-relaxed">
              "{challenge.message}"
            </p>

            <div className="flex items-center gap-4 pt-2">
              <button className="flex items-center gap-2 text-xs text-gray-500 hover:text-brand-green transition-colors">
                <MessageSquare size={16} />
                <span>{challenge.replies} Replies</span>
              </button>
              <button className="flex items-center gap-2 text-xs text-gray-500 hover:text-brand-green transition-colors">
                <Share2 size={16} />
                <span>Share</span>
              </button>
              <button className="ml-auto bg-brand-green hover:bg-emerald-500 text-white px-5 py-2 rounded-xl text-xs font-bold transition-all active:scale-95">
                Accept Challenge
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
