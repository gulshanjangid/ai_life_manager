import { useState, useEffect } from "react";
import { 
  initialTasks, 
  initialHabits, 
  initialTransactions, 
  initialDirectives, 
  defaultSettings 
} from "./data";
import { Task, Habit, Transaction, StudyDirective, AppSettings, AppState } from "./types";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Planner from "./components/Planner";
import HealthHabit from "./components/HealthHabit";
import FinanceManager from "./components/FinanceManager";
import StudyPlanner from "./components/StudyPlanner";
import SettingsView from "./components/SettingsView";

export default function App() {
  // State Initialization with LocalStorage Backup
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("curator_tasks");
    return saved ? JSON.parse(saved) : initialTasks;
  });

  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem("curator_habits");
    return saved ? JSON.parse(saved) : initialHabits;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem("curator_transactions");
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  const [directives, setDirectives] = useState<StudyDirective[]>(() => {
    const saved = localStorage.getItem("curator_directives");
    return saved ? JSON.parse(saved) : initialDirectives;
  });

  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem("curator_settings");
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  const [activeTab, setActiveTab] = useState<string>(() => {
    return localStorage.getItem("curator_active_tab") || "dashboard";
  });

  // Default rich dynamic insights
  const [insights, setInsights] = useState({
    curatorInsights: "Based on your deadlines, prioritizing Q4 Strategy Deck Revisions could save you 4.2 hours later this week.",
    healthInsights: "Neural Load Correlation: Focus sessions drop by 18% when REM sleep falls below 90 mins. Adjusting your 'Deep Work' block to 10:30 AM is mathematically optimal for cognitive efficiency.",
    financeInsights: "Curator Insight: You have allocated $450 more to 'Dining' than your monthly baseline. However, the recent 'Subscription' audit reclaimed $82. Moving this surplus to your 'Tesla Stock' goal is advised.",
    studyInsights: "Academic Intelligence: Your learning coefficient in Quantum Mechanics is at 1.42x of your cohort median. Superposition module successfully mastered. Module 5 unlocks in 14.2 hours.",
  });

  // LocalStorage Sync Effects
  useEffect(() => {
    localStorage.setItem("curator_tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("curator_habits", JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem("curator_transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("curator_directives", JSON.stringify(directives));
  }, [directives]);

  useEffect(() => {
    localStorage.setItem("curator_settings", JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem("curator_active_tab", activeTab);
  }, [activeTab]);

  // Initial load of AI insights
  useEffect(() => {
    const loadCached = localStorage.getItem("curator_insights");
    if (loadCached) {
      setInsights(JSON.parse(loadCached));
    } else {
      // Fetch initial insights lazily to align with current state
      refreshAIInsights();
    }
  }, []);

  // Function to request Gemini AI suggestions from server backend
  const refreshAIInsights = async () => {
    try {
      const res = await fetch("/api/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tasks, habits, transactions, directives, settings }),
      });
      if (res.ok) {
        const data = await res.json();
        setInsights(data);
        localStorage.setItem("curator_insights", JSON.stringify(data));
      }
    } catch (err) {
      console.error("Failed to fetch fresh AI Insights from server:", err);
    }
  };

  // State Mutators
  const addTask = (newTask: Omit<Task, "id">) => {
    const task: Task = {
      ...newTask,
      id: `task-${Date.now()}`,
    };
    setTasks(prev => [task, ...prev]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const toggleHabitDay = (habitId: string, dayIdx: number) => {
    setHabits(prev => prev.map(h => {
      if (h.id === habitId) {
        const nextStatus = [...h.weeklyStatus];
        nextStatus[dayIdx] = !nextStatus[dayIdx];
        
        // Recalculate streak simple approximation
        const checkedCount = nextStatus.filter(Boolean).length;
        const newStreak = h.streak + (nextStatus[dayIdx] ? 1 : -1);

        return {
          ...h,
          weeklyStatus: nextStatus,
          streak: Math.max(0, newStreak),
        };
      }
      return h;
    }));
  };

  const addTransaction = (newTx: Omit<Transaction, "id">) => {
    const tx: Transaction = {
      ...newTx,
      id: `tx-${Date.now()}`,
    };
    setTransactions(prev => [tx, ...prev]);
  };

  const addDirective = (newDir: Omit<StudyDirective, "id">) => {
    const dir: StudyDirective = {
      ...newDir,
      id: `dir-${Date.now()}`,
    };
    setDirectives(prev => [dir, ...prev]);
  };

  const toggleDirective = (id: string) => {
    setDirectives(prev => prev.map(d => d.id === id ? { ...d, completed: !d.completed } : d));
  };

  const deleteDirective = (id: string) => {
    setDirectives(prev => prev.filter(d => d.id !== id));
  };

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  // Navigation router / switch render
  const renderView = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <Dashboard 
            tasks={tasks} 
            toggleTask={toggleTask} 
            transactions={transactions} 
            settings={settings}
            insights={insights}
            refreshAIInsights={refreshAIInsights}
          />
        );
      case "planner":
        return (
          <Planner 
            tasks={tasks} 
            addTask={addTask} 
            toggleTask={toggleTask} 
            insights={insights}
          />
        );
      case "health":
        return (
          <HealthHabit 
            habits={habits} 
            toggleHabitDay={toggleHabitDay} 
            insights={insights}
          />
        );
      case "finance":
        return (
          <FinanceManager 
            transactions={transactions} 
            addTransaction={addTransaction} 
            insights={insights}
          />
        );
      case "study":
        return (
          <StudyPlanner 
            directives={directives} 
            addDirective={addDirective} 
            toggleDirective={toggleDirective} 
            deleteDirective={deleteDirective} 
            insights={insights}
          />
        );
      case "settings":
        return (
          <SettingsView 
            settings={settings} 
            updateSettings={updateSettings} 
            refreshAIInsights={refreshAIInsights}
          />
        );
      default:
        return (
          <Dashboard 
            tasks={tasks} 
            toggleTask={toggleTask} 
            transactions={transactions} 
            settings={settings}
            insights={insights}
            refreshAIInsights={refreshAIInsights}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background relative selection:bg-primary/30 selection:text-primary">
      {/* Persistent Left Sidebar layout */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} settings={settings} />

      {/* Main workspace frame container */}
      <main className="lg:pl-72 pt-32 px-6 lg:px-12 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {renderView()}
        </div>
      </main>
    </div>
  );
}
