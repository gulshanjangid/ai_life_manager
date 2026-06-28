export type CategoryType = "Critical" | "Planned" | "Later";

export interface Task {
  id: string;
  title: string;
  description: string;
  time: string;
  category: CategoryType;
  completed: boolean;
}

export interface Habit {
  id: string;
  name: string;
  streak: number;
  weeklyStatus: boolean[]; // index 0-6 represent Mon-Sun
}

export interface Transaction {
  id: string;
  merchant: string;
  category: string;
  amount: number; // positive for income, negative for expense
  date: string;
  status: string;
}

export interface StudyDirective {
  id: string;
  title: string;
  deadline: string;
  completed: boolean;
}

export type AIPersona = "Analytical" | "Empathetic" | "Minimalist";

export interface AppSettings {
  fullName: string;
  email: string;
  aiPersona: AIPersona;
  syncLifeInsights: boolean;
  syncFinanceAnomalies: boolean;
  syncBiometrics: boolean;
  appearance: "Light" | "Dark";
}

export interface AppState {
  tasks: Task[];
  habits: Habit[];
  transactions: Transaction[];
  directives: StudyDirective[];
  settings: AppSettings;
  activeTab: string;
  insights: {
    curatorInsights: string;
    healthInsights: string;
    financeInsights: string;
    studyInsights: string;
  };
}
