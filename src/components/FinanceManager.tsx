import React, { useState } from "react";
import { 
  Plus, 
  TrendingUp, 
  TrendingDown, 
  ShoppingBag, 
  Briefcase, 
  Utensils, 
  Sparkles, 
  Wallet,
  MoreVertical,
  X,
  Layers,
  ArrowUpRight,
  ArrowDownLeft
} from "lucide-react";
import { Transaction } from "../types";

interface FinanceManagerProps {
  transactions: Transaction[];
  addTransaction: (tx: Omit<Transaction, "id">) => void;
  insights: any;
}

export default function FinanceManager({ transactions, addTransaction, insights }: FinanceManagerProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [merchant, setMerchant] = useState("");
  const [category, setCategory] = useState("Dining");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!merchant.trim() || !amount) return;

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount)) return;

    // Save as negative for expenses, positive for income
    const finalAmount = type === "expense" ? -Math.abs(numAmount) : Math.abs(numAmount);

    const now = new Date();
    addTransaction({
      merchant,
      category,
      amount: finalAmount,
      date: `Today, ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      status: type === "income" ? "Verified" : "Awaiting Sync",
    });

    setMerchant("");
    setAmount("");
    setShowAddForm(false);
  };

  // Re-calculate live numbers from transaction ledger
  const totalLiquidity = transactions.reduce((acc, curr) => acc + curr.amount, 0);
  const totalIncome = transactions.filter(t => t.amount > 0).reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpenses = Math.abs(transactions.filter(t => t.amount < 0).reduce((acc, curr) => acc + curr.amount, 0));

  const evSavingsCurrent = 24500;
  const evSavingsTarget = 60000;
  const evSavingsPercent = Math.round((evSavingsCurrent / evSavingsTarget) * 100);

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case "Income":
        return <Briefcase size={16} className="text-secondary" />;
      case "Dining":
        return <Utensils size={16} className="text-primary-dim" />;
      case "Electronics":
      case "Cloud Services":
        return <ShoppingBag size={16} className="text-primary" />;
      default:
        return <Wallet size={16} className="text-on-surface-variant" />;
    }
  };

  const getCategoryColorClass = (cat: string) => {
    switch (cat) {
      case "Income": return "bg-secondary/15 text-secondary border-secondary/10";
      case "Dining": return "bg-primary-dim/15 text-primary-dim border-primary-dim/10";
      case "Electronics":
      case "Cloud Services": return "bg-primary/15 text-primary border-primary/10";
      default: return "bg-surface-container-highest/60 text-on-surface-variant border-surface-container-highest/20";
    }
  };

  return (
    <div className="space-y-10 animate-fade-in pb-16">
      {/* Header Area */}
      <header className="mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-on-background tracking-tighter leading-none mb-4">
              Financial <span className="text-primary-dim italic font-light">Orchestration.</span>
            </h2>
            <p className="text-on-surface-variant text-base md:text-lg font-light leading-relaxed">
              Your assets are currently trending +12.4% above last month's forecast. AI is suggesting a reallocation for tax efficiency.
            </p>
          </div>
          <button 
            onClick={() => setShowAddForm(true)}
            className="w-full md:w-auto bg-gradient-to-br from-primary to-primary-dim hover:opacity-95 text-black px-6 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(182,160,255,0.4)] transition-all active:scale-95"
          >
            <Plus size={16} strokeWidth={3} />
            <span>New Transaction</span>
          </button>
        </div>
      </header>

      {/* Add Transaction Dialog */}
      {showAddForm && (
        <div className="fixed inset-0 bg-background/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-surface-container-low border border-surface-container-highest/30 rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold font-display text-on-background flex items-center gap-2">
                <Layers className="text-primary" />
                Record Flow
              </h3>
              <button 
                onClick={() => setShowAddForm(false)}
                className="p-1.5 hover:bg-surface-container-highest rounded-full text-on-surface-variant"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Type Switcher */}
              <div className="grid grid-cols-2 gap-2 bg-surface-container p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setType("expense")}
                  className={`py-2 rounded-lg font-semibold text-xs transition-all flex items-center justify-center gap-1.5 ${
                    type === "expense" 
                      ? "bg-error text-black shadow-lg" 
                      : "text-on-surface-variant hover:text-on-background"
                  }`}
                >
                  <ArrowDownLeft size={14} />
                  <span>Expense</span>
                </button>
                <button
                  type="button"
                  onClick={() => setType("income")}
                  className={`py-2 rounded-lg font-semibold text-xs transition-all flex items-center justify-center gap-1.5 ${
                    type === "income" 
                      ? "bg-secondary text-black shadow-lg" 
                      : "text-on-surface-variant hover:text-on-background"
                  }`}
                >
                  <ArrowUpRight size={14} />
                  <span>Income</span>
                </button>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider font-mono">Merchant / Source</label>
                <input 
                  type="text" 
                  value={merchant}
                  onChange={(e) => setMerchant(e.target.value)}
                  placeholder="e.g. Stripe Payout, Apple Store" 
                  className="w-full bg-surface-container-highest rounded-xl border-none p-3.5 text-sm text-on-background focus:ring-1 focus:ring-primary/40 placeholder:text-on-surface-variant/30"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider font-mono">Amount ($)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="e.g. 142.50" 
                    className="w-full bg-surface-container-highest rounded-xl border-none p-3.5 text-sm text-on-background focus:ring-1 focus:ring-primary/40 placeholder:text-on-surface-variant/30 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider font-mono">Category</label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-surface-container-highest rounded-xl border-none p-3.5 text-sm text-on-background focus:ring-1 focus:ring-primary/40"
                  >
                    <option value="Dining">Dining</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Cloud Services">Cloud Services</option>
                    <option value="Income">Income</option>
                    <option value="Grocery">Grocery</option>
                  </select>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-gradient-to-br from-primary to-primary-dim text-black font-bold py-3.5 rounded-xl hover:opacity-95 shadow-lg shadow-primary/10 transition-all mt-4"
              >
                Log Transaction
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Bento Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Total Liquidity summary card */}
        <div className="md:col-span-12 lg:col-span-4 bg-surface-container-low rounded-3xl p-8 flex flex-col justify-between min-h-[320px] relative overflow-hidden group border border-surface-container-highest/10 shadow-lg">
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-500"></div>
          
          <div className="relative z-10 space-y-4">
            <div className="flex justify-between items-start">
              <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono">Total Liquidity</span>
              <span className="text-primary"><Wallet size={20} /></span>
            </div>
            <h3 className="text-4xl font-bold font-display text-on-background tracking-tight">
              ${totalLiquidity.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h3>
            <div className="flex items-center gap-1.5 text-secondary text-xs font-mono font-medium">
              <TrendingUp size={14} />
              <span>+4.2% this week</span>
            </div>
          </div>

          <div className="relative z-10 flex gap-4 mt-8">
            <div className="flex-1 bg-surface-container-highest/40 p-4 rounded-2xl border border-surface-container-highest/20">
              <p className="text-[9px] text-on-surface-variant font-mono uppercase tracking-widest mb-1">Income</p>
              <p className="text-lg font-bold text-secondary font-mono">${totalIncome.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
            </div>
            <div className="flex-1 bg-surface-container-highest/40 p-4 rounded-2xl border border-surface-container-highest/20">
              <p className="text-[9px] text-on-surface-variant font-mono uppercase tracking-widest mb-1">Expenses</p>
              <p className="text-lg font-bold text-error font-mono">${totalExpenses.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
            </div>
          </div>
        </div>

        {/* Expense Histogram Chart */}
        <div className="md:col-span-12 lg:col-span-8 bg-surface-container rounded-3xl p-8 min-h-[320px] border border-surface-container-highest/10 shadow-lg flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <h4 className="text-xl font-bold font-display text-on-background">Monthly Velocity</h4>
            <div className="flex gap-1.5 bg-surface-container-highest/60 p-1 rounded-full border border-surface-container-highest/20 font-mono text-[10px]">
              <button className="px-3.5 py-1.5 rounded-full text-on-surface-variant hover:text-on-background">Weekly</button>
              <button className="px-3.5 py-1.5 rounded-full bg-primary text-black font-bold shadow-md">Monthly</button>
            </div>
          </div>

          <div className="h-44 flex items-end justify-between gap-3 md:gap-5 px-2 relative">
            {/* JAN Bar */}
            <div className="flex-1 bg-surface-container-highest/60 hover:bg-primary/20 rounded-t-lg h-[40%] transition-all duration-300 relative group cursor-pointer">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-surface-container-highest border border-surface-container-highest/40 px-2 py-1 rounded text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 shadow-xl whitespace-nowrap">$1,850</div>
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] font-mono text-on-surface-variant font-bold">JAN</span>
            </div>
            {/* FEB Bar */}
            <div className="flex-1 bg-surface-container-highest/60 hover:bg-primary/20 rounded-t-lg h-[65%] transition-all duration-300 relative group cursor-pointer">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-surface-container-highest border border-surface-container-highest/40 px-2 py-1 rounded text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 shadow-xl whitespace-nowrap">$2,410</div>
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] font-mono text-on-surface-variant font-bold">FEB</span>
            </div>
            {/* MAR Bar */}
            <div className="flex-1 bg-primary/20 hover:bg-primary/30 rounded-t-lg h-[45%] transition-all duration-300 relative group cursor-pointer">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-surface-container-highest border border-surface-container-highest/40 px-2 py-1 rounded text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 shadow-xl whitespace-nowrap">$1,920</div>
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] font-mono text-on-surface-variant font-bold">MAR</span>
            </div>
            {/* APR Bar */}
            <div className="flex-1 bg-surface-container-highest/60 hover:bg-primary/20 rounded-t-lg h-[80%] transition-all duration-300 relative group cursor-pointer">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-surface-container-highest border border-surface-container-highest/40 px-2 py-1 rounded text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 shadow-xl whitespace-nowrap">$3,100</div>
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] font-mono text-on-surface-variant font-bold">APR</span>
            </div>
            {/* MAY Bar */}
            <div className="flex-1 bg-surface-container-highest/60 hover:bg-primary/20 rounded-t-lg h-[55%] transition-all duration-300 relative group cursor-pointer">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-surface-container-highest border border-surface-container-highest/40 px-2 py-1 rounded text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 shadow-xl whitespace-nowrap">$2,150</div>
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] font-mono text-on-surface-variant font-bold">MAY</span>
            </div>
            {/* JUN Bar (Active glow) */}
            <div className="flex-1 bg-gradient-to-t from-primary to-primary-dim rounded-t-lg h-[95%] hover:scale-x-105 transition-all duration-300 relative group cursor-pointer shadow-[0_-2px_15px_rgba(182,160,255,0.4)]">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-primary text-black px-2 py-1 rounded text-[10px] font-mono font-bold pointer-events-none z-10 shadow-xl whitespace-nowrap">${totalExpenses.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] font-mono text-primary font-bold">JUN</span>
            </div>
            {/* JUL Bar */}
            <div className="flex-1 bg-surface-container-highest/60 hover:bg-primary/20 rounded-t-lg h-[30%] transition-all duration-300 relative group cursor-pointer">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-surface-container-highest border border-surface-container-highest/40 px-2 py-1 rounded text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 shadow-xl whitespace-nowrap">$1,200</div>
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] font-mono text-on-surface-variant font-bold">JUL</span>
            </div>
          </div>
          <div className="h-4"></div>
        </div>

        {/* AI Budget Insights */}
        <div className="md:col-span-6 lg:col-span-5 bg-surface-container-low rounded-3xl p-8 border border-primary/5 relative overflow-hidden shadow-lg">
          <div className="absolute inset-0 bg-tertiary/5 blur-3xl rounded-3xl"></div>
          
          <div className="relative z-10 space-y-6 flex flex-col justify-between h-full">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-tertiary">
                <Sparkles size={16} className="fill-tertiary animate-pulse" />
                <h4 className="font-bold text-on-background font-display text-sm uppercase tracking-wider font-mono">Curator Insight</h4>
              </div>
              <p className="text-on-surface text-base md:text-lg leading-relaxed">
                "{insights.financeInsights}"
              </p>
            </div>

            {/* Savings Goal Card */}
            <div className="bg-surface-container-highest/50 border border-surface-container-highest/20 p-4 rounded-2xl flex justify-between items-center shadow-inner">
              <div className="space-y-1">
                <p className="text-[10px] text-on-surface-variant font-mono uppercase tracking-wider font-bold">Savings Goal: EV Fund</p>
                <p className="text-sm font-bold text-on-background font-mono">${evSavingsCurrent.toLocaleString()} / $50,000</p>
              </div>
              <div className="w-14 h-14 rounded-full border-4 border-surface-container flex items-center justify-center relative font-mono text-xs font-bold">
                <div 
                  className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent -rotate-45"
                  style={{ transform: `rotate(${evSavingsPercent * 3.6}deg)` }}
                ></div>
                <span>{evSavingsPercent}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Transaction Flow List */}
        <div className="md:col-span-6 lg:col-span-7 bg-surface-container rounded-3xl p-8 border border-surface-container-highest/10 shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h4 className="text-xl font-bold font-display text-on-background">Recent Flows</h4>
            <button className="text-primary text-sm font-semibold hover:underline font-mono">View Ledger</button>
          </div>

          <div className="space-y-3.5">
            {transactions.slice(0, 3).map((tx) => {
              const isIncome = tx.amount > 0;
              return (
                <div key={tx.id} className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl border border-surface-container-highest/10 hover:bg-surface-container-high transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-inner border border-surface-container-highest/10 ${getCategoryColorClass(tx.category)}`}>
                      {getCategoryIcon(tx.category)}
                    </div>
                    <div>
                      <p className="font-bold text-on-background text-sm leading-none">{tx.merchant}</p>
                      <p className="text-[11px] text-on-surface-variant font-mono mt-1.5">{tx.category} • {tx.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold font-mono text-sm ${isIncome ? "text-secondary" : "text-on-background"}`}>
                      {isIncome ? "+" : "-"}${Math.abs(tx.amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                    <p className={`text-[10px] font-mono mt-0.5 font-bold ${isIncome ? "text-secondary/70" : "text-tertiary"}`}>
                      {tx.status}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Budget Summary Card (Horizontal) */}
        <div className="md:col-span-12 bg-surface-container-highest rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 border border-surface-container-highest/15 shadow-xl">
          <div className="flex-shrink-0">
            <div className="w-28 h-28 rounded-full border-8 border-surface-container flex items-center justify-center relative font-mono text-center">
              <div className="absolute inset-0 rounded-full border-8 border-primary border-r-transparent border-b-transparent rotate-45"></div>
              <div>
                <p className="text-2xl font-bold text-on-background leading-none">68%</p>
                <p className="text-[8px] uppercase tracking-widest text-on-surface-variant font-bold mt-1">Budget Used</p>
              </div>
            </div>
          </div>
          
          <div className="flex-grow grid grid-cols-2 md:grid-cols-4 gap-6 w-full font-sans">
            {[
              { label: "Fixed Costs", value: "$2,800", percent: 90, color: "bg-primary" },
              { label: "Leisure", value: "$1,200", percent: 45, color: "bg-secondary" },
              { label: "Savings", value: "$4,500", percent: 100, color: "bg-tertiary" },
              { label: "Investments", value: "$3,910", percent: 70, color: "bg-primary-dim" },
            ].map((col, idx) => (
              <div key={idx} className="space-y-2">
                <p className="text-[10px] text-on-surface-variant uppercase tracking-wider font-mono font-bold">{col.label}</p>
                <p className="text-xl font-bold text-on-background font-mono leading-none">{col.value}</p>
                <div className="w-full bg-surface-container h-1 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${col.color}`} style={{ width: `${col.percent}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
