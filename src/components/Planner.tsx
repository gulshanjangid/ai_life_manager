import React, { useState } from "react";
import { 
  Plus, 
  Filter, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  MoreHorizontal, 
  Clock, 
  AlarmClock, 
  Dumbbell,
  Check,
  X,
  PlusCircle
} from "lucide-react";
import { Task, CategoryType } from "../types";
import { IMAGES } from "../data";

interface PlannerProps {
  tasks: Task[];
  addTask: (task: Omit<Task, "id">) => void;
  toggleTask: (id: string) => void;
  insights: any;
}

export default function Planner({ tasks, addTask, toggleTask, insights }: PlannerProps) {
  const [selectedDay, setSelectedDay] = useState(5); // Default to day 5 ("TODAY")
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newTime, setNewTime] = useState("10:00 AM");
  const [newCategory, setNewCategory] = useState<CategoryType>("Critical");

  const handleAddTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addTask({
      title: newTitle,
      description: newDesc,
      time: newTime,
      category: newCategory,
      completed: false,
    });
    setNewTitle("");
    setNewDesc("");
    setShowAddForm(false);
  };

  const criticalTasksCount = tasks.filter(t => !t.completed && t.category === "Critical").length;

  return (
    <div className="space-y-10 animate-fade-in pb-16">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            Orchestrate your <span className="text-primary italic font-display font-light">next move</span>.
          </h2>
          <p className="text-on-surface-variant text-base md:text-lg">
            AI-driven prioritization engine active. You have <span className="text-tertiary font-bold">{criticalTasksCount} critical</span> focus blocks today.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none bg-surface-container-highest hover:bg-surface-bright text-on-background px-5 py-3 rounded-xl font-medium border border-surface-container-highest/20 transition-all flex items-center justify-center gap-2">
            <Filter size={16} />
            <span>Filter</span>
          </button>
          <button 
            onClick={() => setShowAddForm(true)}
            className="flex-1 md:flex-none bg-gradient-to-br from-primary to-primary-dim hover:opacity-90 text-black px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2"
          >
            <Plus size={16} strokeWidth={3} />
            <span>Add new task</span>
          </button>
        </div>
      </div>

      {/* Add Task Drawer Modal Overlay */}
      {showAddForm && (
        <div className="fixed inset-0 bg-background/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-surface-container-low border border-surface-container-highest/30 rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold font-display text-on-background flex items-center gap-2">
                <PlusCircle className="text-primary" />
                Add New Focus Block
              </h3>
              <button 
                onClick={() => setShowAddForm(false)}
                className="p-1.5 hover:bg-surface-container-highest rounded-full text-on-surface-variant hover:text-on-background"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddTaskSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider font-mono">Title</label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Q4 Strategy Revisions" 
                  className="w-full bg-surface-container-highest rounded-xl border-none p-3.5 text-sm text-on-background focus:ring-1 focus:ring-primary/40 placeholder:text-on-surface-variant/30"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider font-mono">Description</label>
                <textarea 
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="What needs focus?" 
                  className="w-full bg-surface-container-highest rounded-xl border-none p-3.5 text-sm text-on-background focus:ring-1 focus:ring-primary/40 placeholder:text-on-surface-variant/30 h-20 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider font-mono">Time</label>
                  <input 
                    type="text" 
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    placeholder="10:00 AM" 
                    className="w-full bg-surface-container-highest rounded-xl border-none p-3.5 text-sm text-on-background focus:ring-1 focus:ring-primary/40 placeholder:text-on-surface-variant/30"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider font-mono">Priority</label>
                  <select 
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as CategoryType)}
                    className="w-full bg-surface-container-highest rounded-xl border-none p-3.5 text-sm text-on-background focus:ring-1 focus:ring-primary/40"
                  >
                    <option value="Critical">Critical</option>
                    <option value="Planned">Planned</option>
                    <option value="Later">Later</option>
                  </select>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-gradient-to-br from-primary to-primary-dim text-black font-bold py-3.5 rounded-xl hover:opacity-95 shadow-lg shadow-primary/10 transition-all mt-4"
              >
                Add Focus Block
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Interactive Calendar UI */}
        <div className="lg:col-span-8 bg-surface-container-low rounded-3xl p-6 md:p-8 border border-surface-container-highest/10 shadow-lg">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-2xl font-bold font-display text-on-background">October 2023</h3>
              <p className="text-on-surface-variant text-sm font-semibold mt-0.5">Week 42 • Active Sprints</p>
            </div>
            <div className="flex gap-2 bg-surface-container-highest/60 p-1.5 rounded-full border border-surface-container-highest/20">
              <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-bright text-on-surface-variant hover:text-on-background transition-colors">
                <ChevronLeft size={18} />
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-bright text-on-surface-variant hover:text-on-background transition-colors">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-3 text-center mb-4">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
              <div key={day} className="text-xs font-bold text-on-surface-variant/60 uppercase tracking-widest font-mono">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-3">
            {/* Week 1 (Omitted days with opacity-30) */}
            {[25, 26, 27, 28, 29, 30].map((d) => (
              <div key={`prev-${d}`} className="h-24 rounded-2xl bg-surface-container-highest/10 p-3 opacity-20 text-on-surface-variant text-sm font-semibold font-mono">
                {d}
              </div>
            ))}
            
            {/* Current Days */}
            {[1, 2].map((d) => (
              <div 
                key={`day-${d}`} 
                onClick={() => setSelectedDay(d)}
                className={`h-24 rounded-2xl border cursor-pointer p-3 text-sm font-mono transition-all ${
                  selectedDay === d 
                    ? "bg-surface-container border-primary" 
                    : "border-surface-container-highest/10 hover:border-surface-container-highest/30"
                }`}
              >
                <span className="text-on-surface-variant font-semibold">{d}</span>
              </div>
            ))}

            {/* Day 3 (Dynamic Habit completed highlight) */}
            <div 
              onClick={() => setSelectedDay(3)}
              className={`h-24 rounded-2xl bg-surface-container-highest/40 border cursor-pointer p-3 transition-all ${
                selectedDay === 3 ? "border-primary" : "border-surface-container-highest/10"
              }`}
            >
              <span className="text-on-background font-bold font-mono">3</span>
              <div className="mt-3 h-2 w-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(0,227,253,0.8)]"></div>
            </div>

            {/* Day 4 */}
            <div 
              onClick={() => setSelectedDay(4)}
              className={`h-24 rounded-2xl border cursor-pointer p-3 text-sm font-mono transition-all ${
                selectedDay === 4 ? "bg-surface-container border-primary" : "border-surface-container-highest/10"
              }`}
            >
              <span className="text-on-surface-variant font-semibold">4</span>
            </div>

            {/* Day 5 (glowing TODAY highlight) */}
            <div 
              onClick={() => setSelectedDay(5)}
              className="h-24 rounded-2xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/40 p-3 relative ring-2 ring-primary/20 shadow-[0_0_20px_-2px_rgba(182,160,255,0.25)] cursor-pointer"
            >
              <span className="text-primary font-bold font-mono text-base">5</span>
              <div className="mt-3 space-y-1.5">
                <div className="h-1.5 w-full bg-primary/40 rounded-full"></div>
                <div className="h-1.5 w-2/3 bg-primary/20 rounded-full"></div>
              </div>
              <span className="absolute bottom-2 right-2 text-[8px] font-bold font-mono tracking-widest text-primary">TODAY</span>
            </div>

            {/* Day 6 to 11 */}
            {[6, 7, 8, 9, 10, 11].map((d) => (
              <div 
                key={`day-${d}`} 
                onClick={() => setSelectedDay(d)}
                className={`h-24 rounded-2xl border cursor-pointer p-3 text-sm font-mono transition-all ${
                  selectedDay === d 
                    ? "bg-surface-container border-primary" 
                    : "border-surface-container-highest/10 hover:border-surface-container-highest/30"
                }`}
              >
                <span className="text-on-surface-variant font-semibold">{d}</span>
              </div>
            ))}

            {/* Day 12 (dots highlight) */}
            <div 
              onClick={() => setSelectedDay(12)}
              className={`h-24 rounded-2xl bg-surface-container-highest/40 border cursor-pointer p-3 transition-all ${
                selectedDay === 12 ? "border-primary" : "border-surface-container-highest/10"
              }`}
            >
              <span className="text-on-background font-bold font-mono">12</span>
              <div className="mt-3 flex gap-1.5">
                <div className="h-2 w-2 rounded-full bg-tertiary"></div>
                <div className="h-2 w-2 rounded-full bg-secondary"></div>
              </div>
            </div>

            {/* Day 13 to 15 */}
            {[13, 14, 15].map((d) => (
              <div 
                key={`day-${d}`} 
                onClick={() => setSelectedDay(d)}
                className={`h-24 rounded-2xl border cursor-pointer p-3 text-sm font-mono transition-all ${
                  selectedDay === d 
                    ? "bg-surface-container border-primary" 
                    : "border-surface-container-highest/10 hover:border-surface-container-highest/30"
                }`}
              >
                <span className="text-on-surface-variant font-semibold">{d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Sidebar & Focus Tasks */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* AI Curator Insights */}
          <div className="bg-[#23262c] rounded-3xl p-6 relative overflow-hidden group border border-tertiary/10 shadow-lg">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-tertiary/10 blur-3xl rounded-full"></div>
            <div className="relative z-10 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-tertiary">
                <Sparkles size={16} className="animate-pulse fill-tertiary" />
                <span className="text-[10px] font-bold uppercase tracking-widest font-mono">AI Curator Insights</span>
              </div>
              <p className="text-on-background leading-relaxed font-medium text-sm">
                "{insights.curatorInsights}"
              </p>
            </div>
          </div>

          {/* Focus Tasks List */}
          <div className="bg-surface-container-low rounded-3xl p-6 shadow-lg border border-surface-container-highest/10">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold font-display">Focus Tasks</h3>
              <span className="text-[10px] bg-surface-container-highest px-3 py-1 rounded-full font-bold text-on-surface-variant font-mono uppercase tracking-wider">
                {tasks.filter(t => !t.completed).length} Active
              </span>
            </div>

            <div className="space-y-4">
              {tasks.filter(t => !t.completed).map((task) => {
                let borderCol = "border-on-surface-variant/20";
                let badgeCol = "text-on-surface-variant";
                if (task.category === "Critical") {
                  borderCol = "border-l-4 border-error";
                  badgeCol = "text-error";
                } else if (task.category === "Planned") {
                  borderCol = "border-l-4 border-secondary";
                  badgeCol = "text-secondary";
                }

                return (
                  <div 
                    key={task.id}
                    className={`p-4 rounded-2xl bg-surface-container hover:bg-surface-container-high transition-all flex flex-col gap-2 group cursor-pointer shadow-sm ${borderCol}`}
                    onClick={() => toggleTask(task.id)}
                  >
                    <div className="flex justify-between items-start">
                      <span className={`text-[10px] font-bold uppercase tracking-widest font-mono ${badgeCol}`}>
                        {task.category}
                      </span>
                      <button className="text-on-surface-variant group-hover:text-on-background transition-colors p-0.5 rounded hover:bg-surface-bright">
                        <MoreHorizontal size={14} />
                      </button>
                    </div>
                    <h4 className="text-on-background font-bold text-sm leading-tight group-hover:text-primary transition-colors">
                      {task.title}
                    </h4>
                    <p className="text-on-surface-variant text-xs line-clamp-1">
                      {task.description}
                    </p>
                    <div className="flex items-center gap-3 mt-1.5">
                      <div className="flex -space-x-1.5">
                        <div className="w-5 h-5 rounded-full border border-surface-container bg-surface-container-highest overflow-hidden">
                          <img src={IMAGES.avatarSidebar} className="w-full h-full object-cover" alt="co" />
                        </div>
                      </div>
                      <span className="text-[10px] font-medium text-on-surface-variant flex items-center gap-1 font-mono">
                        <Clock size={10} /> {task.time}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Bottom Reminders Grid Section */}
        <div className="lg:col-span-12 space-y-4 mt-6">
          <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-1 font-mono">Up Next Notifications</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Meeting Reminder */}
            <div className="bg-surface-container-low border border-surface-container-highest/10 p-6 rounded-3xl flex items-start gap-5 shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-secondary/10 border border-secondary/15 flex items-center justify-center text-secondary flex-shrink-0 shadow-lg">
                <AlarmClock size={20} className="text-secondary animate-bounce" />
              </div>
              <div className="flex-grow min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-secondary font-mono">Meeting Reminder</span>
                  <span className="text-[10px] text-on-surface-variant font-mono">2m ago</span>
                </div>
                <p className="text-on-background font-bold text-sm leading-snug">Sync with Alex Chen</p>
                <p className="text-xs text-on-surface-variant truncate mt-0.5">Starts in 10 minutes. Zoom link attached.</p>
                <div className="mt-4 flex gap-4">
                  <button className="text-[10px] font-bold uppercase tracking-widest text-secondary hover:underline font-mono">Join Now</button>
                  <button className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:underline font-mono">Snooze</button>
                </div>
              </div>
            </div>

            {/* Wellness Check */}
            <div className="bg-surface-container-low border border-surface-container-highest/10 p-6 rounded-3xl flex items-start gap-5 shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/15 flex items-center justify-center text-primary flex-shrink-0 shadow-lg">
                <Dumbbell size={20} className="text-primary" />
              </div>
              <div className="flex-grow min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-primary font-mono">Wellness Check</span>
                  <span className="text-[10px] text-on-surface-variant font-mono">15m ago</span>
                </div>
                <p className="text-on-background font-bold text-sm leading-snug">Hydration Break</p>
                <p className="text-xs text-on-surface-variant truncate mt-0.5">You've been focused for 2 hours. Drink some water.</p>
                <div className="mt-4">
                  <button className="text-[10px] font-bold uppercase tracking-widest text-primary hover:underline font-mono">Mark as Done</button>
                </div>
              </div>
            </div>

            {/* Visual Accent Card: Weekly Overview */}
            <div className="relative rounded-3xl overflow-hidden group shadow-xl h-44 md:h-auto border border-surface-container-highest/15 bg-black">
              <img 
                src={IMAGES.weeklyOverview} 
                alt="Mental clarity flow gradient background" 
                className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
              <div className="absolute bottom-5 left-5 right-5">
                <h4 className="text-on-background font-bold text-lg font-display">Weekly Overview</h4>
                <p className="text-on-surface-variant text-xs mt-0.5">Review your achievements for the week.</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
