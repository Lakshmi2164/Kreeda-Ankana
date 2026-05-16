import { useState } from 'react';
import { Calendar as CalendarIcon, Swords, Trophy, User as UserIcon, LogOut, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import GroundCalendar from './GroundCalendar';
import ChallengeBoard from './ChallengeBoard';
import ScoreWall from './ScoreWall';

type Tab = 'calendar' | 'challenges' | 'scores' | 'profile';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('calendar');

  const tabs = [
    { id: 'calendar', label: 'Ground', icon: CalendarIcon },
    { id: 'challenges', label: 'Match', icon: Swords },
    { id: 'scores', label: 'Scores', icon: Trophy },
    { id: 'profile', label: 'Team', icon: UserIcon },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'calendar': return <GroundCalendar />;
      case 'challenges': return <ChallengeBoard />;
      case 'scores': return <ScoreWall />;
      case 'profile': return (
        <div className="p-6 text-center">
          <div className="w-24 h-24 bg-brand-green/20 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-brand-green">
            <UserIcon size={48} className="text-brand-green" />
          </div>
          <h2 className="text-2xl font-bold">The Warriors</h2>
          <p className="text-gray-500">Village: Rampur</p>
          <div className="mt-8 space-y-4">
            <button className="w-full bg-brand-input p-4 rounded-xl flex items-center justify-between">
              <span>Team Settings</span>
              <div className="w-2 h-2 rounded-full bg-brand-green" />
            </button>
            <button className="w-full bg-red-500/10 text-red-500 p-4 rounded-xl flex items-center justify-center gap-2">
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      );
      default: return null;
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-brand-dark border-x border-white/5 relative overflow-hidden">
      {/* Header */}
      <header className="p-4 border-bottom border-white/5 flex items-center justify-between sticky top-0 bg-brand-dark/80 backdrop-blur-md z-20">
        <div className="flex items-center gap-2">
          <Trophy className="text-brand-green" size={24} />
          <h1 className="font-display font-bold tracking-widest text-lg italic">KREEDA</h1>
        </div>
        <button className="bg-brand-green/10 text-brand-green p-2 rounded-lg hover:bg-brand-green/20 transition-colors">
          <Plus size={20} />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 scrollbar-hide">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-brand-card/90 backdrop-blur-xl border-t border-white/5 px-6 py-4 flex items-center justify-between z-30">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as Tab)}
            className={cn(
              "flex flex-col items-center gap-1 transition-all relative",
              activeTab === tab.id ? "text-brand-green" : "text-gray-500"
            )}
          >
            <tab.icon size={24} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div 
                layoutId="activeTab"
                className="absolute -top-1 w-1 h-1 bg-brand-green rounded-full shadow-[0_0_8px_rgba(34,197,94,0.8)]"
              />
            )}
          </button>
        ))}
      </nav>
    </div>
  );
}
