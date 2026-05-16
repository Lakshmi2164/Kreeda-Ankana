import { useState } from 'react';
import { Trophy, Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

export default function Auth({ onAuthSuccess }: { onAuthSuccess: () => void }) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate auth for now
    setTimeout(() => {
      setIsLoading(false);
      onAuthSuccess();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col items-center justify-center p-6 select-none">
      {/* Trophy Icon Section */}
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="mb-8 relative"
      >
        <div className="relative z-10">
          <Trophy className="w-24 h-24 text-brand-green" strokeWidth={1.5} />
          {/* Decorative rings like in the image */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 border-brand-green opacity-40 animate-ping" />
        </div>
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-1 bg-brand-green/30 blur-md rounded-full" />
      </motion.div>

      {/* Logo Section */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-display font-bold tracking-widest text-white italic">
          KREEDA
        </h1>
        <p className="text-sm font-sans tracking-[0.5em] text-gray-500 uppercase mt-1">
          ANKANA
        </p>
      </div>

      {/* Form Section */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-sm"
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-white">Team Registration</h2>
          <p className="text-gray-500 text-sm mt-1 text-balance">Register your team to get started!</p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Team Name Input */}
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-green transition-colors">
              <User size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Team Name"
              className="w-full bg-brand-input border border-transparent focus:border-brand-green/50 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-gray-600 transition-all outline-none focus:ring-4 focus:ring-brand-green/10"
              required
            />
          </div>

          {/* Email Input */}
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-green transition-colors">
              <Mail size={20} />
            </div>
            <input 
              type="email" 
              placeholder="Email Address"
              className="w-full bg-brand-input border border-transparent focus:border-brand-green/50 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-gray-600 transition-all outline-none focus:ring-4 focus:ring-brand-green/10"
              required
            />
          </div>

          {/* Password Input */}
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-green transition-colors">
              <Lock size={20} />
            </div>
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Password"
              className="w-full bg-brand-input border border-transparent focus:border-brand-green/50 rounded-2xl py-4 pl-12 pr-12 text-white placeholder:text-gray-600 transition-all outline-none focus:ring-4 focus:ring-brand-green/10"
              required
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* Submit Button */}
          <button 
            type="submit"
            disabled={isLoading}
            className={cn(
              "w-full bg-brand-green hover:bg-green-500 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-brand-green/20 relative overflow-hidden active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed uppercase tracking-widest mt-6",
              isLoading && "cursor-wait"
            )}
          >
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center justify-center gap-2"
                >
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Loading...</span>
                </motion.div>
              ) : (
                <motion.span
                  key="text"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  Get Started
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-8">
          Already have an account? <button className="text-brand-green font-bold hover:underline">Sign In</button>
        </p>
      </motion.div>
    </div>
  );
}
