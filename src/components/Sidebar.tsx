import { 
  LayoutDashboard, 
  CalendarRange, 
  Coins, 
  BookOpen, 
  Activity, 
  Settings, 
  Sparkles,
  User,
  Bell
} from "lucide-react";
import { AppSettings } from "../types";
import { IMAGES } from "../data";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  settings: AppSettings;
}

export default function Sidebar({ activeTab, setActiveTab, settings }: SidebarProps) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "planner", label: "Smart Planner", icon: CalendarRange },
    { id: "finance", label: "Finance Manager", icon: Coins },
    { id: "study", label: "Study Planner", icon: BookOpen },
    { id: "health", label: "Health & Habit", icon: Activity },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col py-8 gap-2 h-screen w-72 fixed left-0 top-0 bg-surface-container-low shadow-2xl shadow-black/40 z-40 pt-24 border-r border-surface-container-highest/20">
        {/* Intelligence Pulse Indicator */}
        <div className="px-8 mb-8">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-surface-container/50 border border-surface-container-highest/30">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dim flex items-center justify-center text-black">
              <Sparkles size={20} className="animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-on-background font-display leading-tight">Intelligence Pulse</h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                <span className="text-[10px] text-on-surface-variant font-semibold uppercase tracking-wider">System Active</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex flex-col gap-1 px-4">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-4 py-3.5 px-5 rounded-xl transition-all duration-300 font-sans font-medium text-sm text-left group ${
                  isActive
                    ? "bg-gradient-to-br from-primary to-primary-dim text-black font-semibold shadow-lg shadow-primary/10"
                    : "text-on-surface-variant hover:text-on-background hover:bg-surface-container-highest/40 hover:translate-x-1"
                }`}
              >
                <IconComponent 
                  size={18} 
                  className={`transition-colors duration-300 ${
                    isActive ? "text-black" : "text-on-surface-variant group-hover:text-primary"
                  }`} 
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Active Profile Footer */}
        <div className="mt-auto px-6">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-container/30 border border-surface-container-highest/20">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-primary/20 bg-surface-container-highest">
              <img 
                src={IMAGES.avatarSidebar} 
                alt="Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-semibold text-on-background truncate font-display">
                {settings.fullName}
              </span>
              <span className="text-[10px] text-on-surface-variant truncate font-mono">
                {settings.aiPersona} Mode
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Top Header Bar for Desktop (Left Padding for Sidebar) and Mobile */}
      <header className="fixed top-0 w-full z-30 bg-background/80 backdrop-blur-xl flex justify-between items-center px-6 lg:px-8 h-20 border-b border-surface-container-highest/10 shadow-lg shadow-black/10">
        <div className="flex items-center gap-3 lg:pl-72">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
            <Sparkles size={16} />
          </div>
          <h1 className="text-xl lg:text-2xl font-bold bg-gradient-to-br from-primary to-primary-dim bg-clip-text text-transparent font-display tracking-tight cursor-pointer" onClick={() => setActiveTab("dashboard")}>
            Digital Curator
          </h1>
        </div>

        {/* Notifications & Settings Header Links */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-highest/50 border border-surface-container-highest/10">
            <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse shadow-[0_0_8px_rgba(255,150,187,0.5)]"></span>
            <span className="text-[10px] font-bold text-on-surface-variant tracking-widest font-mono uppercase">AI SYNCED</span>
          </div>

          <button 
            onClick={() => setActiveTab("settings")}
            className="p-2.5 text-on-surface-variant hover:text-on-background hover:bg-surface-container-highest rounded-full transition-all relative"
          >
            <Bell size={18} />
            <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-tertiary rounded-full"></span>
          </button>

          <div 
            onClick={() => setActiveTab("settings")}
            className="w-10 h-10 rounded-full overflow-hidden border border-primary/20 bg-surface-container-highest cursor-pointer hover:opacity-80 transition-opacity"
          >
            <img 
              src={IMAGES.avatarHeader} 
              alt="Avatar" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 w-full bg-background/90 backdrop-blur-xl h-20 flex justify-around items-center px-2 z-40 border-t border-surface-container-highest/10 shadow-2xl shadow-black/50">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center gap-1.5 py-2 px-3 rounded-xl transition-all duration-300 ${
                isActive ? "text-primary font-bold" : "text-on-surface-variant hover:text-on-background"
              }`}
            >
              <IconComponent size={20} className={isActive ? "text-primary" : "text-on-surface-variant"} />
              <span className="text-[10px] font-display font-medium tracking-tighter uppercase">{item.label.split(" ")[0]}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
