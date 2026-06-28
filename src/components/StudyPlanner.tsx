import React, { useState } from "react";
import { 
  Sparkles, 
  BookOpen, 
  Clock, 
  TrendingUp, 
  PlusCircle, 
  BookOpenCheck,
  CheckCircle2,
  Bookmark,
  ChevronRight,
  Brain,
  Trash2,
  Plus
} from "lucide-react";
import { StudyDirective } from "../types";
import { IMAGES } from "../data";

interface StudyPlannerProps {
  directives: StudyDirective[];
  addDirective: (dir: Omit<StudyDirective, "id">) => void;
  toggleDirective: (id: string) => void;
  deleteDirective: (id: string) => void;
  insights: any;
}

export default function StudyPlanner({ 
  directives, 
  addDirective, 
  toggleDirective, 
  deleteDirective, 
  insights 
}: StudyPlannerProps) {
  const [newDirectiveTitle, setNewDirectiveTitle] = useState("");
  const [newDirectiveDeadline, setNewDirectiveDeadline] = useState("");

  const handleAddDirective = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDirectiveTitle.trim()) return;

    addDirective({
      title: newDirectiveTitle,
      deadline: newDirectiveDeadline || "Due tomorrow",
      completed: false,
    });

    setNewDirectiveTitle("");
    setNewDirectiveDeadline("");
  };

  // Calculate live velocity numbers based on directives
  const totalDirs = directives.length;
  const completedDirs = directives.filter(d => d.completed).length;
  const quantMechanicsBase = 60;
  // Increase progress by ratio of completed directives
  const quantMechanicsProgress = totalDirs > 0 
    ? Math.min(Math.round(quantMechanicsBase + (completedDirs / totalDirs) * 40), 100)
    : 72;

  const handleLibraryDrill = () => {
    alert("Digital Curator: Drills initialized. Core concept: Superposition states & unitary matrix operations. 12 cards active.");
  };

  return (
    <div className="space-y-10 animate-fade-in pb-16">
      {/* Header Area */}
      <header className="max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold font-display leading-tight mb-4">
          Elevate your <span className="text-primary italic font-light">Knowledge Architecture</span>
        </h2>
        <p className="text-on-surface-variant text-base md:text-lg max-w-2xl leading-relaxed font-light">
          Dynamic course curriculum active. Target milestones calibrated to current cognitive velocity.
        </p>
      </header>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Course Velocity Table */}
        <section className="lg:col-span-7 bg-surface-container-low rounded-3xl p-6 md:p-8 border border-surface-container-highest/10 shadow-lg flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold font-display mb-6 flex items-center gap-2.5">
              <TrendingUp className="text-primary" size={18} />
              Course Velocity
            </h3>
            
            <div className="space-y-6">
              {/* Course 1 */}
              <div className="p-4 rounded-2xl bg-surface-container/40 border border-surface-container-highest/20 relative group">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-on-background text-sm group-hover:text-primary transition-colors">Quantum Mechanics</h4>
                    <p className="text-xs text-on-surface-variant font-mono mt-0.5">Academic Velocity: <span className="text-secondary">1.42x average</span></p>
                  </div>
                  <span className="px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold rounded-full uppercase font-mono tracking-wider">Active</span>
                </div>
                <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden mb-1.5">
                  <div className="bg-gradient-to-r from-primary to-primary-dim h-full rounded-full transition-all duration-500" style={{ width: `${quantMechanicsProgress}%` }}></div>
                </div>
                <div className="flex justify-between text-[10px] font-mono font-bold text-on-surface-variant">
                  <span>Current progress</span>
                  <span>{quantMechanicsProgress}%</span>
                </div>
              </div>

              {/* Course 2 */}
              <div className="p-4 rounded-2xl bg-surface-container/40 border border-surface-container-highest/20 relative group">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-on-background text-sm">Neural Networks</h4>
                    <p className="text-xs text-on-surface-variant font-mono mt-0.5">Academic Velocity: <span className="text-secondary">1.10x average</span></p>
                  </div>
                  <span className="px-3 py-1 bg-surface-container-highest border border-surface-container-highest/40 text-on-surface-variant text-[10px] font-bold rounded-full uppercase font-mono tracking-wider">Planned</span>
                </div>
                <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden mb-1.5">
                  <div className="bg-secondary h-full rounded-full" style={{ width: "48%" }}></div>
                </div>
                <div className="flex justify-between text-[10px] font-mono font-bold text-on-surface-variant">
                  <span>Current progress</span>
                  <span>48%</span>
                </div>
              </div>

              {/* Course 3 */}
              <div className="p-4 rounded-2xl bg-surface-container/40 border border-surface-container-highest/20 relative group">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-on-background text-sm">Advanced Calculus</h4>
                    <p className="text-xs text-on-surface-variant font-mono mt-0.5">Academic Velocity: <span className="text-error">0.90x average</span></p>
                  </div>
                  <span className="px-3 py-1 bg-error/10 border border-error/15 text-error text-[10px] font-bold rounded-full uppercase font-mono tracking-wider">Lagging</span>
                </div>
                <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden mb-1.5">
                  <div className="bg-error/70 h-full rounded-full" style={{ width: "15%" }}></div>
                </div>
                <div className="flex justify-between text-[10px] font-mono font-bold text-on-surface-variant">
                  <span>Current progress</span>
                  <span>15%</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Study Directives Tracker */}
        <section className="lg:col-span-5 bg-surface-container-low rounded-3xl p-6 md:p-8 border border-surface-container-highest/10 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold font-display flex items-center gap-2.5">
                <BookOpenCheck className="text-tertiary" size={18} />
                Study Directives
              </h3>
              <span className="text-[10px] bg-surface-container-highest px-3 py-1 rounded-full font-bold text-on-surface-variant font-mono uppercase tracking-wider">
                {directives.filter(d => !d.completed).length} Tasks
              </span>
            </div>

            {/* Directives List */}
            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
              {directives.map((dir) => (
                <div 
                  key={dir.id}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-container border border-surface-container-highest/15 hover:bg-surface-container-high transition-all"
                >
                  <div 
                    onClick={() => toggleDirective(dir.id)}
                    className="flex items-center gap-3 cursor-pointer flex-1"
                  >
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                      dir.completed 
                        ? "bg-primary border-primary text-black" 
                        : "border-on-surface-variant/40 hover:border-primary"
                    }`}>
                      {dir.completed && <CheckCircle2 size={12} className="stroke-[3]" />}
                    </div>
                    <div className="min-w-0">
                      <p className={`text-sm font-semibold truncate ${
                        dir.completed ? "text-on-surface-variant line-through" : "text-on-background"
                      }`}>
                        {dir.title}
                      </p>
                      <p className="text-[10px] text-on-surface-variant font-mono mt-0.5">{dir.deadline}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => deleteDirective(dir.id)}
                    className="p-1.5 text-on-surface-variant hover:text-error hover:bg-error/15 rounded-xl transition-all"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Add Directive Form */}
          <form onSubmit={handleAddDirective} className="mt-6 pt-4 border-t border-surface-container-highest/20 flex gap-2">
            <input 
              type="text" 
              value={newDirectiveTitle}
              onChange={(e) => setNewDirectiveTitle(e.target.value)}
              placeholder="e.g. Read Superposition" 
              className="flex-grow bg-surface-container rounded-xl border-none p-3 text-xs text-on-background placeholder:text-on-surface-variant/30 focus:ring-1 focus:ring-primary/40"
            />
            <button 
              type="submit"
              className="px-4 py-3 bg-gradient-to-br from-primary to-primary-dim text-black font-bold rounded-xl text-xs hover:opacity-95 transition-all flex items-center justify-center gap-1.5"
            >
              <Plus size={14} strokeWidth={3} />
              <span>Add</span>
            </button>
          </form>
        </section>

        {/* AI Study Recommendations */}
        <section className="lg:col-span-12 bg-gradient-to-r from-surface-container-low to-surface-container-highest rounded-3xl p-6 md:p-8 border border-primary/10 relative overflow-hidden shadow-lg">
          <div className="absolute top-6 right-6 text-tertiary opacity-20">
            <Sparkles size={54} className="animate-pulse" />
          </div>
          <div className="relative z-10 flex flex-col gap-4">
            <div className="flex items-center gap-2 text-tertiary">
              <Sparkles size={16} className="fill-tertiary" />
              <span className="text-[10px] font-bold uppercase tracking-widest font-mono">Academic Intelligence (Gemini Sync)</span>
            </div>
            <p className="text-on-background leading-relaxed font-medium text-base md:text-lg max-w-4xl">
              "{insights.studyInsights}"
            </p>
          </div>
        </section>

        {/* Today's Focus Timeline */}
        <section className="lg:col-span-6 bg-surface-container-low rounded-3xl p-6 md:p-8 border border-surface-container-highest/10 shadow-lg">
          <h3 className="text-lg font-bold font-display mb-6 flex items-center gap-2.5">
            <Clock className="text-primary" size={18} />
            Today's Focus Timeline
          </h3>

          <div className="space-y-5 relative pl-4">
            <div className="absolute left-6 top-3 bottom-3 w-0.5 bg-surface-container-highest/60"></div>

            <div className="flex gap-4 items-start relative group">
              <div className="w-2 h-2 rounded-full bg-primary mt-1.5 -ml-3.5 border border-background shadow-[0_0_8px_rgba(182,160,255,0.8)]"></div>
              <div>
                <span className="text-xs text-primary font-mono font-bold">14:00 • Quantum Field Theory</span>
                <p className="text-sm font-bold text-on-background mt-0.5 leading-snug">Topic: Wavefunctions & Superposition</p>
                <p className="text-xs text-on-surface-variant">Reviewing operators and state vectors.</p>
              </div>
            </div>

            <div className="flex gap-4 items-start relative group">
              <div className="w-2 h-2 rounded-full bg-secondary mt-1.5 -ml-3.5 border border-background shadow-[0_0_8px_rgba(0,227,253,0.8)]"></div>
              <div>
                <span className="text-xs text-secondary font-mono font-bold">16:30 • AI Optimization Pause</span>
                <p className="text-sm font-bold text-on-background mt-0.5 leading-snug">Hydration check-in, walk outdoors</p>
                <p className="text-xs text-on-surface-variant">20-minute active pause for optical recalibration.</p>
              </div>
            </div>

            <div className="flex gap-4 items-start relative group">
              <div className="w-2 h-2 rounded-full bg-primary mt-1.5 -ml-3.5 border border-background shadow-[0_0_8px_rgba(182,160,255,0.8)]"></div>
              <div>
                <span className="text-xs text-primary font-mono font-bold">18:00 • Advanced Neural Nets</span>
                <p className="text-sm font-bold text-on-background mt-0.5 leading-snug">Topic: Transformers and Attention Mechanics</p>
                <p className="text-xs text-on-surface-variant">Calculating key-value mapping parameters.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Curated Library & AI Flashcards */}
        <section className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Curated Library */}
          <div className="relative rounded-3xl overflow-hidden group shadow-xl h-48 md:h-auto border border-surface-container-highest/15 bg-black flex flex-col justify-end p-6">
            <img 
              src={IMAGES.curatedLibrary} 
              alt="Curated reading library layout" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
            <div className="relative z-10 space-y-3">
              <span className="px-2.5 py-1 bg-primary/20 text-primary text-[9px] font-bold rounded-md font-mono uppercase tracking-wider">Curated Library</span>
              <div>
                <h4 className="text-on-background font-bold text-base font-display">Superposition & Entanglement</h4>
                <p className="text-on-surface-variant text-[11px] font-mono mt-0.5">Author: J. J. Sakurai</p>
              </div>
              <button 
                onClick={handleLibraryDrill}
                className="text-xs font-bold uppercase tracking-widest text-primary hover:underline flex items-center gap-1 font-mono pt-1"
              >
                <span>Resume Reading</span>
                <ChevronRight size={12} />
              </button>
            </div>
          </div>

          {/* AI Flashcards */}
          <div className="relative rounded-3xl overflow-hidden group shadow-xl h-48 md:h-auto border border-surface-container-highest/15 bg-black flex flex-col justify-end p-6">
            <img 
              src={IMAGES.flashcards} 
              alt="Neural networks study drills" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
            <div className="relative z-10 space-y-3">
              <span className="px-2.5 py-1 bg-tertiary/20 text-tertiary text-[9px] font-bold rounded-md font-mono uppercase tracking-wider">Active Drills</span>
              <div>
                <h4 className="text-on-background font-bold text-base font-display">Quantum Logic Gates</h4>
                <p className="text-on-surface-variant text-[11px] font-mono mt-0.5">Focus: Hadamard, CNOT, Pauli-X</p>
              </div>
              <button 
                onClick={handleLibraryDrill}
                className="text-xs font-bold uppercase tracking-widest text-tertiary hover:underline flex items-center gap-1 font-mono pt-1"
              >
                <span>Start Drill</span>
                <ChevronRight size={12} />
              </button>
            </div>
          </div>

        </section>

      </div>
    </div>
  );
}
