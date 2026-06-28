import { useState } from "react";
import { 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Moon, 
  Compass, 
  Flame, 
  Plus, 
  Minus,
  Activity,
  Heart
} from "lucide-react";
import { Habit } from "../types";
import { IMAGES } from "../data";

interface HealthHabitProps {
  habits: Habit[];
  toggleHabitDay: (habitId: string, dayIdx: number) => void;
  insights: any;
}

export default function HealthHabit({ habits, toggleHabitDay, insights }: HealthHabitProps) {
  const [activeMins, setActiveMins] = useState(42);
  const targetMins = 60;

  // Calculate dynamic habit adherence rate
  // total checked / total checkboxes
  let totalChecks = 0;
  let checkedCount = 0;
  habits.forEach(h => {
    totalChecks += 7;
    h.weeklyStatus.forEach(status => {
      if (status) checkedCount++;
    });
  });
  const habitAdherence = totalChecks > 0 ? Math.round((checkedCount / totalChecks) * 100) : 0;

  // SVG Ring values
  const radius = 80;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * radius;
  const progressRatio = Math.min(activeMins / targetMins, 1);
  const strokeDashoffset = circumference - progressRatio * circumference;

  const handleAdjustSchedule = () => {
    alert("Digital Curator: Evening deep work block successfully moved to 10:30 AM tomorrow for optimal REM recovery.");
  };

  return (
    <div className="space-y-10 animate-fade-in pb-16">
      {/* Header Area */}
      <header className="max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold font-display mb-4 leading-tight">
          Optimizing your <span className="text-primary italic font-light">vitality</span>
        </h2>
        <p className="text-on-surface-variant text-base md:text-lg max-w-2xl leading-relaxed font-light">
          System scan complete. Your recovery is at <span className="text-secondary font-bold font-mono">84%</span>. We recommend a low-intensity mobility session today to offset yesterday's neural load.
        </p>
      </header>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Interactive Habit Matrix */}
        <section className="lg:col-span-8 bg-surface-container-low rounded-3xl p-6 md:p-8 border border-surface-container-highest/10 shadow-lg">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h3 className="text-2xl font-bold font-display mb-1 text-on-background">Habit Matrix</h3>
              <p className="text-on-surface-variant text-sm font-medium">Current Streak: 12 Days</p>
            </div>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center hover:bg-surface-bright text-on-surface-variant hover:text-on-background transition-colors">
                <ChevronLeft size={16} />
              </button>
              <button className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center hover:bg-surface-bright text-on-surface-variant hover:text-on-background transition-colors">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-8 gap-2 font-mono text-center">
              <div className="text-left text-xs font-bold text-on-surface-variant/40 uppercase tracking-widest pl-2">HABIT</div>
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                <div key={day} className="text-xs font-bold text-on-surface-variant/60 uppercase tracking-widest">{day}</div>
              ))}
            </div>

            {/* Habit Rows */}
            {habits.map((habit) => (
              <div key={habit.id} className="grid grid-cols-8 gap-2 items-center">
                <div className="text-left font-display font-bold text-sm text-on-background truncate pl-2">{habit.name}</div>
                {habit.weeklyStatus.map((completed, dayIdx) => (
                  <div key={dayIdx} className="flex justify-center">
                    <button
                      onClick={() => toggleHabitDay(habit.id, dayIdx)}
                      className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center transition-all ${
                        completed
                          ? habit.id === "habit-1" 
                            ? "bg-primary/20 text-primary border border-primary/30" 
                            : habit.id === "habit-2"
                              ? "bg-secondary/20 text-secondary border border-secondary/30"
                              : "bg-tertiary/20 text-tertiary border border-tertiary/30"
                          : "bg-surface-container hover:bg-surface-container-high border border-surface-container-highest/10 hover:scale-105"
                      }`}
                    >
                      <div className={`w-2.5 h-2.5 rounded-full transition-all ${
                        completed
                          ? habit.id === "habit-1" 
                            ? "bg-primary" 
                            : habit.id === "habit-2"
                              ? "bg-secondary"
                              : "bg-tertiary"
                          : "bg-transparent"
                      }`} />
                    </button>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Sleep Performance Stats */}
        <section className="lg:col-span-4 bg-surface-container-low rounded-3xl p-6 md:p-8 overflow-hidden relative group border border-surface-container-highest/10 shadow-lg">
          <div className="absolute top-6 right-6 text-secondary/25 group-hover:text-secondary/70 transition-all duration-300">
            <Moon size={32} />
          </div>
          <h3 className="text-xs font-bold text-on-surface-variant/60 uppercase tracking-widest font-mono mb-6">Sleep Performance</h3>
          
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-4xl md:text-5xl font-bold font-display text-on-background">7h 42m</span>
            <span className="text-secondary font-semibold font-mono text-sm">+12%</span>
          </div>
          <p className="text-on-surface-variant text-xs font-mono font-medium mb-8">Deep Sleep: 2h 15m (Optimal)</p>
          
          <div className="h-28 flex items-end gap-1.5 pt-4">
            <div className="flex-1 bg-secondary/10 rounded-t-lg h-3/4 hover:bg-secondary/25 transition-all"></div>
            <div className="flex-1 bg-secondary/10 rounded-t-lg h-1/2 hover:bg-secondary/25 transition-all"></div>
            <div className="flex-1 bg-secondary/10 rounded-t-lg h-2/3 hover:bg-secondary/25 transition-all"></div>
            <div className="flex-1 bg-secondary/15 rounded-t-lg h-5/6 hover:bg-secondary/25 transition-all"></div>
            <div className="flex-1 bg-secondary/40 rounded-t-lg h-3/4 hover:bg-secondary/60 transition-all"></div>
            <div className="flex-1 bg-secondary rounded-t-lg h-full hover:scale-x-105 transition-all shadow-[0_-2px_10px_rgba(0,227,253,0.4)]"></div>
            <div className="flex-1 bg-secondary/25 rounded-t-lg h-1/3 hover:bg-secondary/40 transition-all"></div>
          </div>
        </section>

        {/* Active Minutes Radial Tracker */}
        <section className="lg:col-span-4 bg-surface-container-low rounded-3xl p-6 md:p-8 flex flex-col items-center justify-between border border-surface-container-highest/10 shadow-lg">
          <div className="w-full text-left">
            <h3 className="text-xs font-bold text-on-surface-variant/60 uppercase tracking-widest font-mono mb-4">Active Minutes</h3>
          </div>

          <div className="relative w-44 h-44 flex items-center justify-center my-4">
            {/* SVG Ring */}
            <svg className="w-full h-full transform -rotate-90">
              <circle 
                className="text-surface-container-highest" 
                cx="88" 
                cy="88" 
                fill="transparent" 
                r={radius} 
                stroke="currentColor" 
                strokeWidth={strokeWidth}
              />
              <circle 
                className="text-tertiary transition-all duration-500 ease-out" 
                cx="88" 
                cy="88" 
                fill="transparent" 
                r={radius} 
                stroke="currentColor" 
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <span className="block text-4xl font-bold font-display text-on-background">{activeMins}</span>
              <span className="text-[10px] text-on-surface-variant font-semibold tracking-wider uppercase font-mono">Goal: {targetMins}m</span>
            </div>
          </div>

          {/* Active Minute Controls */}
          <div className="w-full flex items-center justify-between bg-surface-container p-3 rounded-2xl border border-surface-container-highest/20 mt-4">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-tertiary/10 text-tertiary">
                <Flame size={14} className="fill-tertiary" />
              </div>
              <span className="text-xs font-bold font-display">Intensity Peak</span>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setActiveMins(prev => Math.max(prev - 5, 0))}
                className="p-1.5 bg-surface-container-highest hover:bg-surface-bright rounded-md text-on-background hover:scale-105 active:scale-95 transition-all"
              >
                <Minus size={12} strokeWidth={3} />
              </button>
              <span className="text-sm font-bold font-mono">142 BPM</span>
              <button 
                onClick={() => setActiveMins(prev => Math.min(prev + 5, 120))}
                className="p-1.5 bg-surface-container-highest hover:bg-surface-bright rounded-md text-on-background hover:scale-105 active:scale-95 transition-all"
              >
                <Plus size={12} strokeWidth={3} />
              </button>
            </div>
          </div>
        </section>

        {/* Intelligence Insights Card */}
        <section className="lg:col-span-8 bg-gradient-to-br from-surface-container-low to-surface-container-highest rounded-3xl p-6 md:p-8 border border-primary/10 flex flex-col md:flex-row gap-8 items-center shadow-xl">
          <div className="w-full md:w-2/5 aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-black border border-surface-container-highest/40">
            <img 
              src={IMAGES.neuralLoad} 
              alt="Neural load abstract map representing clarity" 
              className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:scale-105 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="px-3.5 py-1.5 bg-primary/15 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full font-mono">AI Analysis</div>
              <div className="h-[1px] flex-1 bg-surface-container-highest/60"></div>
            </div>
            <h3 className="text-2xl font-bold font-display text-on-background">Neural Load Correlation</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              "{insights.healthInsights}"
            </p>
            <button 
              onClick={handleAdjustSchedule}
              className="bg-primary hover:opacity-90 text-black px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 active:scale-95 transition-all shadow-lg shadow-primary/20"
            >
              <span>Adjust Schedule</span>
              <Sparkles size={14} className="fill-black" />
            </button>
          </div>
        </section>

        {/* Weekly Resilience Sliders */}
        <section className="lg:col-span-4 bg-surface-container-low rounded-3xl p-6 md:p-8 flex flex-col justify-between border border-surface-container-highest/10 shadow-lg">
          <div>
            <h3 className="text-xs font-bold text-on-surface-variant/60 uppercase tracking-widest font-mono mb-8">Weekly Resilience</h3>
            
            <div className="space-y-5">
              <div>
                <div className="flex justify-between items-end mb-1.5">
                  <span className="text-sm font-semibold text-on-background">Mental Clarity</span>
                  <span className="text-xs font-bold text-primary font-mono">88%</span>
                </div>
                <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: "88%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-end mb-1.5">
                  <span className="text-sm font-semibold text-on-background">Physical Power</span>
                  <span className="text-xs font-bold text-secondary font-mono">72%</span>
                </div>
                <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full bg-secondary rounded-full" style={{ width: "72%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-end mb-1.5">
                  <span className="text-sm font-semibold text-on-background">Habit Adherence</span>
                  <span className="text-xs font-bold text-tertiary font-mono">{habitAdherence}%</span>
                </div>
                <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full bg-tertiary rounded-full transition-all duration-500" style={{ width: `${habitAdherence}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-surface-container-highest/20">
            <p className="text-xs text-on-surface-variant/80 italic leading-relaxed font-sans">
              "True consistency is not perfection, but the refusal to quit on your baseline."
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}
