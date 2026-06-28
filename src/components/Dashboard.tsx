import { useState, useEffect } from "react";
import { 
  Check, 
  Clock, 
  TrendingUp, 
  ShoppingBag, 
  Sparkles, 
  ArrowRight,
  Sun,
  Flame,
  Droplet,
  Zap,
  RefreshCw,
  Heart
} from "lucide-react";
import { Task, Transaction, AppSettings, AIPersona } from "../types";
import { IMAGES } from "../data";

interface DashboardProps {
  tasks: Task[];
  toggleTask: (id: string) => void;
  transactions: Transaction[];
  settings: AppSettings;
  insights: any;
  refreshAIInsights: () => Promise<void>;
}

export default function Dashboard({ 
  tasks, 
  toggleTask, 
  transactions, 
  settings, 
  insights, 
  refreshAIInsights 
}: DashboardProps) {
  const [localTime, setLocalTime] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Set up local clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setLocalTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refreshAIInsights();
    setIsRefreshing(false);
  };

  // Dynamically calculate efficiency rate based on tasks checked off
  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;
  const efficiencyRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Filter out recent outflows
  const recentOutflows = transactions
    .filter(t => t.amount < 0)
    .slice(0, 2);

  const totalLiquidity = transactions.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="space-y-10 animate-fade-in pb-16">
      {/* Welcome Hero Area */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="w-full md:w-3/5">
          <span className="text-primary font-medium tracking-[0.2em] uppercase text-xs mb-3 block">Digital Curator OS</span>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-on-background mb-4">
            Good Evening, <span className="text-primary-dim italic">{settings.fullName.split(" ")[0]}</span>
          </h1>
          <p className="text-on-surface-variant text-base md:text-lg max-w-md font-light leading-relaxed">
            Your cognitive load is currently <span className="text-secondary font-medium">optimal</span>. I've orchestrated your evening routine for maximum recovery.
          </p>
        </div>

        {/* Dynamic Local Clock */}
        <div className="flex gap-4">
          <div className="bg-surface-container p-5 rounded-2xl flex items-center gap-4 shadow-xl border border-surface-container-highest/20">
            <div className="w-12 h-12 rounded-full bg-tertiary/10 flex items-center justify-center text-tertiary">
              <Sun className="animate-spin-slow text-tertiary" size={24} />
            </div>
            <div>
              <div className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold font-mono">Local Time</div>
              <div className="text-2xl font-bold font-display">{localTime || "19:42"}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Dynamic AI Insights Pulse (Interactive Banner) */}
        <div className="lg:col-span-12 bg-gradient-to-r from-surface-container-low to-surface-container rounded-3xl p-6 md:p-8 border border-primary/10 relative overflow-hidden shadow-2xl group">
          <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
            <Sparkles size={80} className="text-primary" />
          </div>
          <div className="relative z-10 space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2 text-tertiary">
                <Sparkles size={18} className="animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest font-mono">Curator Intelligence Engine ({settings.aiPersona})</span>
              </div>
              <button 
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-surface-container-highest/60 hover:bg-surface-bright text-xs text-primary font-semibold transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
              >
                <RefreshCw size={12} className={isRefreshing ? "animate-spin" : ""} />
                <span>{isRefreshing ? "Synthesizing..." : "Refresh Insights"}</span>
              </button>
            </div>
            <p className="text-on-background text-lg font-medium max-w-4xl leading-relaxed">
              "{insights.curatorInsights}"
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-mono text-on-surface-variant">
              <span>• Sleep performance at 92% optimality</span>
              <span>• Learning efficiency +42% vs cohort</span>
            </div>
          </div>
        </div>

        {/* Focus Timeline (Upcoming Flow) */}
        <div className="lg:col-span-8 bg-surface-container-low rounded-3xl p-6 md:p-8 relative overflow-hidden group border border-surface-container-highest/10">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2.5 font-display">
              <Clock className="text-primary" size={20} />
              Upcoming Flow
            </h2>
            <span className="text-xs text-primary hover:underline font-semibold cursor-pointer">View Timeline</span>
          </div>

          <div className="space-y-4 relative">
            <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-surface-container-highest/40"></div>
            
            {/* Project Deep Work */}
            <div className="flex items-start gap-6 p-4 rounded-2xl hover:bg-surface-container/60 transition-all cursor-pointer relative z-10 group">
              <div className="w-12 text-on-surface-variant font-mono text-sm pt-1 text-right">20:00</div>
              <div className="w-4 h-4 rounded-full bg-primary mt-2 -ml-8 border-4 border-background group-hover:scale-125 transition-transform shadow-[0_0_10px_rgba(182,160,255,0.6)]"></div>
              <div className="flex-1">
                <div className="text-lg font-semibold text-on-background">Project Deep Work</div>
                <div className="text-on-surface-variant text-sm mt-0.5">Designing Digital Curator System Architecture</div>
              </div>
              <span className="px-3 py-1 bg-primary/15 text-primary text-[10px] font-bold rounded-full uppercase font-mono tracking-wider">Critical</span>
            </div>

            {/* Reflective Study */}
            <div className="flex items-start gap-6 p-4 rounded-2xl hover:bg-surface-container/60 transition-all cursor-pointer relative z-10 group">
              <div className="w-12 text-primary font-mono text-sm pt-1 text-right">21:30</div>
              <div className="w-4 h-4 rounded-full bg-secondary mt-2 -ml-8 border-4 border-background group-hover:scale-125 transition-transform shadow-[0_0_10px_rgba(0,227,253,0.6)]"></div>
              <div className="flex-1">
                <div className="text-lg font-semibold text-on-background">Reflective Study</div>
                <div className="text-on-surface-variant text-sm mt-0.5">Quantum Computing Basics - Module 4</div>
              </div>
              <span className="px-3 py-1 bg-secondary/15 text-secondary text-[10px] font-bold rounded-full uppercase font-mono tracking-wider">Learning</span>
            </div>
          </div>
        </div>

        {/* Daily Tasks Summary & Efficiency */}
        <div className="lg:col-span-4 bg-surface-container-low rounded-3xl p-6 md:p-8 flex flex-col justify-between border border-surface-container-highest/10 shadow-lg">
          <div>
            <h2 className="text-lg md:text-xl font-bold mb-6 flex items-center gap-2 font-display">
              <TrendingUp className="text-tertiary" size={18} />
              Daily Tasks
            </h2>
            <div className="space-y-3.5">
              {tasks.slice(0, 3).map((task) => (
                <div 
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className="flex items-center gap-4 group cursor-pointer"
                >
                  <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                    task.completed 
                      ? "bg-primary border-primary text-black" 
                      : "border-on-surface-variant/40 group-hover:border-primary"
                  }`}>
                    {task.completed && <Check size={14} strokeWidth={3} />}
                  </div>
                  <span className={`text-sm transition-all truncate ${
                    task.completed 
                      ? "text-on-surface-variant line-through" 
                      : "text-on-background hover:text-primary"
                  }`}>
                    {task.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-surface-container-highest/20">
            <div className="flex justify-between items-center text-sm font-semibold mb-2">
              <span className="text-on-surface-variant font-display">Efficiency Rate</span>
              <span className="text-primary font-mono font-bold">{efficiencyRate}%</span>
            </div>
            <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-primary to-primary-dim h-full rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(182,160,255,0.4)]"
                style={{ width: `${efficiencyRate}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Health Progress: Vital Signs */}
        <div className="lg:col-span-6 bg-surface-container-low rounded-3xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center border border-surface-container-highest/10">
          <div className="space-y-6">
            <div>
              <h2 className="text-lg md:text-xl font-bold font-display">Vital Signs</h2>
              <p className="text-on-surface-variant text-xs mt-1 italic font-mono flex items-center gap-1.5">
                <Heart size={12} className="text-error animate-pulse fill-error" />
                Pulse stable at 62 BPM
              </p>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-on-surface-variant uppercase tracking-wider font-mono">Steps completed</span>
                  <span className="text-on-background font-bold">8,421 <span className="text-on-surface-variant text-[10px]">/ 10k</span></span>
                </div>
                <div className="w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden">
                  <div className="bg-secondary h-full rounded-full" style={{ width: "84.2%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-on-surface-variant uppercase tracking-wider font-mono">Hydration rate</span>
                  <span className="text-on-background font-bold">1.8L <span className="text-on-surface-variant text-[10px]">/ 2.5L</span></span>
                </div>
                <div className="w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden">
                  <div className="bg-secondary-dim/75 h-full rounded-full" style={{ width: "72%" }}></div>
                </div>
              </div>
            </div>
          </div>
          <div className="h-44 rounded-2xl overflow-hidden shadow-inner relative group border border-surface-container-highest/20 bg-black">
            <img 
              src={IMAGES.vitalSigns} 
              alt="Heart sync flows" 
              className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4 text-center">
              <div className="text-2xl font-bold text-secondary font-display uppercase tracking-tight">Active</div>
              <div className="text-[9px] font-mono uppercase tracking-widest text-on-surface-variant mt-0.5">Heart Sync Active</div>
            </div>
          </div>
        </div>

        {/* Finance Overview */}
        <div className="lg:col-span-6 bg-surface-container-low rounded-3xl p-6 md:p-8 relative overflow-hidden border border-surface-container-highest/10">
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="text-on-surface-variant text-xs font-mono uppercase tracking-widest font-semibold">Total Liquidity</div>
              <h3 className="text-3xl font-bold text-on-background mt-1 font-display tracking-tight">${totalLiquidity.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
            </div>
            <div className="w-12 h-12 bg-surface-container-highest rounded-2xl flex items-center justify-center text-secondary border border-surface-container-highest/30">
              <ShoppingBag size={20} />
            </div>
          </div>

          <div className="space-y-3.5">
            <div className="text-xs font-bold uppercase tracking-wider text-on-surface-variant font-mono">Recent Outflow</div>
            {recentOutflows.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-3 rounded-2xl bg-surface-container/60 border border-surface-container-highest/15 hover:bg-surface-container-high transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-error/10 flex items-center justify-center text-error border border-error/10">
                    <ShoppingBag size={14} />
                  </div>
                  <div>
                    <span className="font-semibold text-sm text-on-background block">{tx.merchant}</span>
                    <span className="text-xs text-on-surface-variant font-mono">{tx.category}</span>
                  </div>
                </div>
                <span className="font-mono text-error font-bold text-sm">-${Math.abs(tx.amount).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Study Progress: Cognitive Development */}
        <div className="lg:col-span-12 bg-gradient-to-br from-surface-container to-surface-container-low border border-surface-container-highest/10 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 shadow-2xl relative">
          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-tertiary/15 rounded-xl flex items-center justify-center text-tertiary">
                <Sparkles size={16} />
              </div>
              <h2 className="text-xl font-bold font-display">Cognitive Development</h2>
            </div>
            <p className="text-on-surface-variant text-sm max-w-lg leading-relaxed">
              "{insights.studyInsights}"
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {["Q-Bits Intro", "Superposition", "Active: Entanglement"].map((tag, idx) => (
                <span 
                  key={idx} 
                  className={`px-3.5 py-1.5 rounded-full text-[10px] font-bold border ${
                    idx === 2 
                      ? "bg-primary/10 border-primary/20 text-primary" 
                      : "bg-surface-container-highest border-surface-container-highest/20 text-on-surface-variant"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Histogram Chart Representation */}
          <div className="w-full md:w-64 h-32 bg-background rounded-2xl flex items-end justify-center p-4 gap-2 border border-surface-container-highest/20 shadow-inner relative overflow-hidden">
            <div className="w-8 bg-tertiary/25 rounded-t-md h-12 hover:bg-tertiary/40 transition-all"></div>
            <div className="w-8 bg-tertiary/45 rounded-t-md h-20 hover:bg-tertiary/60 transition-all"></div>
            <div className="w-8 bg-tertiary/65 rounded-t-md h-16 hover:bg-tertiary/80 transition-all"></div>
            <div className="w-8 bg-tertiary/85 rounded-t-md h-28 hover:bg-tertiary transition-all"></div>
            <div className="w-8 bg-tertiary rounded-t-md h-full hover:scale-y-105 transition-all shadow-[0_-2px_8px_rgba(255,150,187,0.3)]"></div>
            <div className="w-8 bg-surface-container-highest rounded-t-md h-6"></div>
            <div className="w-8 bg-surface-container-highest rounded-t-md h-9"></div>
          </div>
        </div>

      </div>

      {/* Center Intelligence Action Button */}
      <div className="fixed bottom-10 right-10 z-50">
        <button 
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-dim shadow-[0_15px_40px_-5px_rgba(182,160,255,0.4)] flex items-center justify-center text-black hover:scale-110 active:scale-95 transition-all group border border-primary/20"
        >
          <Zap size={28} className={`group-hover:rotate-12 transition-transform ${isRefreshing ? "animate-spin" : ""}`} />
        </button>
      </div>
    </div>
  );
}
