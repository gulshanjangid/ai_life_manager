import React, { useState } from "react";
import { 
  Sparkles, 
  User, 
  Mail, 
  Brain, 
  Bell, 
  ShieldAlert, 
  CreditCard, 
  Lock,
  ChevronRight,
  Eye,
  Settings,
  Sparkle
} from "lucide-react";
import { AppSettings, AIPersona } from "../types";

interface SettingsViewProps {
  settings: AppSettings;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  refreshAIInsights: () => Promise<void>;
}

export default function SettingsView({ settings, updateSettings, refreshAIInsights }: SettingsViewProps) {
  const [fullName, setFullName] = useState(settings.fullName);
  const [email, setEmail] = useState(settings.email);
  const [aiPersona, setAiPersona] = useState<AIPersona>(settings.aiPersona);
  const [syncLife, setSyncLife] = useState(settings.syncLifeInsights);
  const [syncFinance, setSyncFinance] = useState(settings.syncFinanceAnomalies);
  const [syncBiometrics, setSyncBiometrics] = useState(settings.syncBiometrics);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Save state globally
    updateSettings({
      fullName,
      email,
      aiPersona,
      syncLifeInsights: syncLife,
      syncFinanceAnomalies: syncFinance,
      syncBiometrics,
    });

    // Automatically trigger a refresh of insights with the new persona
    setTimeout(async () => {
      try {
        await refreshAIInsights();
        alert("Digital Curator: Settings saved successfully. AI Persona calibrated. Lifestyle insights recalculated.");
      } catch (err) {
        alert("Digital Curator: Settings saved locally.");
      } finally {
        setIsSaving(false);
      }
    }, 600);
  };

  const handleUpgrade = () => {
    alert("Digital Curator Prime: Upgrades are currently handled by cloud orchestration. Standard sandbox access is fully active.");
  };

  return (
    <div className="space-y-10 animate-fade-in pb-16">
      {/* Header Area */}
      <header className="max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold font-display leading-tight mb-4">
          Profile <span className="text-primary italic font-light">Configuration</span>
        </h2>
        <p className="text-on-surface-variant text-base md:text-lg max-w-2xl leading-relaxed font-light">
          Calibrate system parameters and AI personas to align with your focus goals.
        </p>
      </header>

      {/* Bento Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Profile Configuration Form */}
        <section className="lg:col-span-8 bg-surface-container-low rounded-3xl p-6 md:p-8 border border-surface-container-highest/10 shadow-lg">
          <h3 className="text-lg font-bold font-display mb-6 flex items-center gap-2.5">
            <Settings className="text-primary" size={18} />
            System Calibration
          </h3>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <User size={12} />
                  Full Name
                </label>
                <input 
                  type="text" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-surface-container rounded-xl border-none p-3.5 text-sm text-on-background focus:ring-1 focus:ring-primary/40"
                  required
                />
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <Mail size={12} />
                  Email Address
                </label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-surface-container rounded-xl border-none p-3.5 text-sm text-on-background focus:ring-1 focus:ring-primary/40"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* AI Persona Selection */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <Brain size={12} />
                  AI Persona Preference
                </label>
                <select 
                  value={aiPersona}
                  onChange={(e) => setAiPersona(e.target.value as AIPersona)}
                  className="w-full bg-surface-container rounded-xl border-none p-3.5 text-sm text-on-background focus:ring-1 focus:ring-primary/40"
                >
                  <option value="Analytical">Analytical (Data-driven, precise metrics)</option>
                  <option value="Empathetic">Empathetic (Warm, supportive, focus on recovery)</option>
                  <option value="Minimalist">Minimalist (Direct bullet-points, high speed)</option>
                </select>
              </div>

              {/* Environment / Interface */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <Eye size={12} />
                  Interface Theme
                </label>
                <div className="bg-surface-container-highest/60 p-3.5 rounded-xl text-sm font-semibold text-on-surface-variant flex justify-between items-center border border-surface-container-highest/20">
                  <span>Nocturnal Slate (Custom Optimized)</span>
                  <span className="text-[10px] bg-primary/20 border border-primary/25 text-primary px-2.5 py-1 rounded-md font-mono uppercase font-bold">Locked</span>
                </div>
              </div>
            </div>

            {/* Notification & Sync Matrices */}
            <div className="pt-4 border-t border-surface-container-highest/20">
              <h4 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider font-mono mb-4 flex items-center gap-1.5">
                <Bell size={12} />
                Synchronization Matrix
              </h4>

              <div className="space-y-4">
                {/* Sync Life Insights */}
                <div className="flex items-center justify-between p-4 bg-surface-container/40 rounded-2xl border border-surface-container-highest/10 hover:bg-surface-container-high transition-colors">
                  <div>
                    <span className="text-sm font-semibold text-on-background block">Sync Life Insights</span>
                    <span className="text-xs text-on-surface-variant">Calculate daily productivity trends and focus timelines on-demand.</span>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setSyncLife(!syncLife)}
                    className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none ${syncLife ? "bg-primary" : "bg-surface-container-highest"}`}
                  >
                    <span className={`w-4 h-4 rounded-full bg-black absolute top-1 left-1 transition-transform ${syncLife ? "translate-x-5" : ""}`} />
                  </button>
                </div>

                {/* Sync Finance Anomalies */}
                <div className="flex items-center justify-between p-4 bg-surface-container/40 rounded-2xl border border-surface-container-highest/10 hover:bg-surface-container-high transition-colors">
                  <div>
                    <span className="text-sm font-semibold text-on-background block">Sync Finance Anomalies</span>
                    <span className="text-xs text-on-surface-variant">Flag unverified subscription charges and outlier dining expenses.</span>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setSyncFinance(!syncFinance)}
                    className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none ${syncFinance ? "bg-primary" : "bg-surface-container-highest"}`}
                  >
                    <span className={`w-4 h-4 rounded-full bg-black absolute top-1 left-1 transition-transform ${syncFinance ? "translate-x-5" : ""}`} />
                  </button>
                </div>

                {/* Sync Biometrics */}
                <div className="flex items-center justify-between p-4 bg-surface-container/40 rounded-2xl border border-surface-container-highest/10 hover:bg-surface-container-high transition-colors">
                  <div>
                    <span className="text-sm font-semibold text-on-background block">Sync Biometrics</span>
                    <span className="text-xs text-on-surface-variant">Pull live pulse patterns and sleep curves directly from wearable SDKs.</span>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setSyncBiometrics(!syncBiometrics)}
                    className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none ${syncBiometrics ? "bg-primary" : "bg-surface-container-highest"}`}
                  >
                    <span className={`w-4 h-4 rounded-full bg-black absolute top-1 left-1 transition-transform ${syncBiometrics ? "translate-x-5" : ""}`} />
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSaving}
              className="bg-gradient-to-br from-primary to-primary-dim hover:opacity-95 text-black px-8 py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-primary/10 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
            >
              {isSaving ? "Calibrating..." : "Save & Re-Calibrate AI"}
            </button>
          </form>
        </section>

        {/* Upgrade Premium & Security Widget */}
        <section className="lg:col-span-4 space-y-6">
          
          {/* Curator Prime Card */}
          <div className="bg-[#23262c] rounded-3xl p-6 relative overflow-hidden group border border-primary/20 shadow-xl">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/10 blur-3xl rounded-full"></div>
            <div className="relative z-10 flex flex-col justify-between h-full gap-8">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-primary">
                  <Sparkles size={18} className="animate-pulse fill-primary" />
                  <span className="text-xs font-bold uppercase tracking-wider font-mono">Curator Prime</span>
                </div>
                <h4 className="text-xl font-bold text-on-background font-display">Upgrade to ultimate lifestyle automation.</h4>
                <p className="text-on-surface-variant text-xs leading-relaxed font-light">
                  Unlock direct calendar injections, real-time wearable biometrics synchronization, unlimited Gemini predictions, and advanced custom system prompt builders.
                </p>
              </div>
              <button 
                onClick={handleUpgrade}
                className="w-full bg-primary hover:opacity-90 text-black py-3.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95"
              >
                <CreditCard size={14} />
                <span>Upgrade Now</span>
              </button>
            </div>
          </div>

          {/* Security Tier Credentials */}
          <div className="bg-surface-container-low rounded-3xl p-6 border border-surface-container-highest/10 shadow-lg space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-surface-container-highest rounded-xl flex items-center justify-center text-on-surface-variant border border-surface-container-highest/20">
                <Lock size={16} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-on-background font-display">Security Tier</h4>
                <p className="text-[10px] text-on-surface-variant font-mono">Standard Encrypted Local Data</p>
              </div>
            </div>
            <p className="text-on-surface-variant text-xs leading-relaxed">
              Your API parameters, preferences, logged checklist items, and balance transactions are stored securely within your container workspace sandbox. No data leaves the OS.
            </p>
            <div className="pt-2 flex justify-between items-center text-[10px] font-mono font-bold text-on-surface-variant/80">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                SSL ACTIVE
              </span>
              <span>v1.0.4-LTS</span>
            </div>
          </div>

        </section>

      </div>
    </div>
  );
}
