import { useState } from 'react';
import { format, addDays, startOfToday, isSameDay } from 'date-fns';
import { Check, Clock } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';

const SLOTS = [
  "06:00 AM", "07:00 AM", "08:00 AM", "09:00 AM", "10:00 AM", 
  "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM"
];

const MOCK_BOOKINGS = [
  { id: '1', time: "05:00 PM", team: "The Warriors", status: "confirmed" },
  { id: '2', time: "06:00 PM", team: "Village Kings", status: "confirmed" },
];

export default function GroundCalendar() {
  const [selectedDate, setSelectedDate] = useState(startOfToday());
  const days = Array.from({ length: 7 }, (_, i) => addDays(startOfToday(), i));

  return (
    <div className="p-4 space-y-6">
      {/* Hero Card */}
      <div className="bg-gradient-to-br from-brand-green to-emerald-700 p-6 rounded-3xl shadow-xl shadow-brand-green/20">
        <h3 className="text-white font-bold text-lg">Main Ground</h3>
        <p className="text-white/80 text-sm">Rampur Village, Sector 4</p>
        <div className="mt-4 flex items-center gap-2 text-xs font-bold bg-white/20 w-fit px-3 py-1 rounded-full text-white uppercase">
          <div className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse" />
          Live Status: Free Now
        </div>
      </div>

      {/* Date Selector */}
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {days.map((day) => (
          <button
            key={day.toISOString()}
            onClick={() => setSelectedDate(day)}
            className={cn(
              "flex flex-col items-center min-w-[60px] py-3 rounded-2xl transition-all",
              isSameDay(day, selectedDate) 
                ? "bg-brand-green text-white shadow-lg shadow-brand-green/20" 
                : "bg-brand-input text-gray-500 hover:bg-white/5"
            )}
          >
            <span className="text-[10px] uppercase font-bold tracking-widest">{format(day, 'EEE')}</span>
            <span className="text-lg font-bold">{format(day, 'd')}</span>
          </button>
        ))}
      </div>

      {/* Time Slots Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h4 className="font-bold">Available Slots</h4>
          <span className="text-xs text-gray-500">{format(selectedDate, 'MMMM d')}</span>
        </div>
        
        <div className="grid gap-3">
          {SLOTS.map((slot) => {
            const booking = MOCK_BOOKINGS.find(b => b.time === slot);
            return (
              <motion.div
                whileTap={{ scale: 0.98 }}
                key={slot}
                className={cn(
                  "p-4 rounded-2xl flex items-center justify-between border transition-all",
                  booking 
                    ? "bg-brand-card border-white/5 opacity-80" 
                    : "bg-brand-input border-transparent hover:border-brand-green/30 cursor-pointer"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    booking ? "bg-white/5" : "bg-brand-green/10"
                  )}>
                    <Clock size={18} className={booking ? "text-gray-500" : "text-brand-green"} />
                  </div>
                  <div>
                    <p className="font-bold text-sm">{slot}</p>
                    <p className="text-xs text-gray-500">
                      {booking ? `Booked by ${booking.team}` : "Available for booking"}
                    </p>
                  </div>
                </div>
                
                {booking ? (
                  <div className="text-brand-green">
                    <Check size={20} />
                  </div>
                ) : (
                  <button className="bg-brand-green/10 hover:bg-brand-green text-brand-green hover:text-white px-4 py-2 rounded-xl text-xs font-bold transition-all">
                    Book
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
