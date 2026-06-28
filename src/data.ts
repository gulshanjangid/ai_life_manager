import { Task, Habit, Transaction, StudyDirective, AppSettings } from "./types";

export const initialTasks: Task[] = [
  {
    id: "task-1",
    title: "Q4 Strategy Deck Revisions",
    description: "Review feedback from the board and update revenue projections.",
    time: "10:00 AM",
    category: "Critical",
    completed: false,
  },
  {
    id: "task-2",
    title: "Weekly Sync with Product",
    description: "Alignment on the new design system components.",
    time: "02:30 PM",
    category: "Planned",
    completed: false,
  },
  {
    id: "task-3",
    title: "Update Documentation",
    description: "Refining the API endpoints for mobile integration.",
    time: "04:00 PM",
    category: "Later",
    completed: false,
  },
  {
    id: "task-4",
    title: "Morning workout - HIIT",
    description: "High-intensity interval training session.",
    time: "07:30 AM",
    category: "Planned",
    completed: true,
  },
  {
    id: "task-5",
    title: "Review weekly expenses",
    description: "Reconcile recent flows and credit statements.",
    time: "06:00 PM",
    category: "Later",
    completed: false,
  },
  {
    id: "task-6",
    title: "Submit project proposal",
    description: "Draft scope of work and milestones.",
    time: "05:00 PM",
    category: "Critical",
    completed: false,
  }
];

export const initialHabits: Habit[] = [
  {
    id: "habit-1",
    name: "Meditation",
    streak: 12,
    weeklyStatus: [true, true, false, true, true, true, false],
  },
  {
    id: "habit-2",
    name: "Deep Work",
    streak: 8,
    weeklyStatus: [true, true, true, true, false, false, false],
  },
  {
    id: "habit-3",
    name: "Hydration",
    streak: 15,
    weeklyStatus: [true, true, true, true, true, true, false],
  }
];

export const initialTransactions: Transaction[] = [
  {
    id: "tx-1",
    merchant: "Apple Store",
    category: "Electronics",
    amount: -1299.00,
    date: "Today, 2:45 PM",
    status: "Awaiting Sync",
  },
  {
    id: "tx-2",
    merchant: "Stripe Payout",
    category: "Income",
    amount: 8420.00,
    date: "Yesterday",
    status: "Verified",
  },
  {
    id: "tx-3",
    merchant: "The Nomad Club",
    category: "Dining",
    amount: -156.40,
    date: "June 12",
    status: "Monthly Recurring",
  },
  {
    id: "tx-4",
    merchant: "Organic Grocery",
    category: "Dining",
    amount: -142.20,
    date: "June 10",
    status: "Verified",
  },
  {
    id: "tx-5",
    merchant: "Cloud Services",
    category: "Cloud Services",
    amount: -24.99,
    date: "June 05",
    status: "Verified",
  }
];

export const initialDirectives: StudyDirective[] = [
  {
    id: "dir-1",
    title: "Complete Thesis Draft",
    deadline: "Friday, 18:00",
    completed: false,
  },
  {
    id: "dir-2",
    title: "Review Logic Gates",
    deadline: "Completed 2h ago",
    completed: true,
  }
];

export const defaultSettings: AppSettings = {
  fullName: "Alexander Vance",
  email: "alexander.vance@intelligence.io",
  aiPersona: "Analytical",
  syncLifeInsights: true,
  syncFinanceAnomalies: true,
  syncBiometrics: false,
  appearance: "Dark",
};

export const IMAGES = {
  avatarHeader: "https://lh3.googleusercontent.com/aida-public/AB6AXuDYphj5iLILlGU2cMbXetOus5Q7BJPuVIwuXPFoAAZrQF9fcy6o-Lr08aChch7BXAvzk6uckWxy85_i9qjN89kt3LKoPHWoTWOBCDwyxmpUBOOa0CP3UH7EusihSQ7cKRqkE2yatP8Uma4G1N27aGmcoI1NNQGSI0ku-5m7FJsEJDXqyCLewp6p-CWlCoRKE_KPwQxK0YCGXDQg1ehROhjHTdI7A5x59ghB_j9DVMvGCFFDsB5NoO-0VYrEZuwwX6nyQ5EiUAwSDp8",
  avatarSidebar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAYCPkFMiP3G5inpgzZg9W9IEx7E-wKOjVMPTklot9JXAAC_2qL5RwKDpiL2sWE2XIKnwKZuCR5WfHfVuDjU6Rtft38N-sP4-Rn9zpHazupSTmnGKSNu4CxTSwjNS5q8xLimNZqihxYSDKxAArhNHcEGg6WF5zmPrcrYrqp1FaVMbWkvjVCXNrOdGP_1OnlK54Cy5LfumUoAVs06SZeT4MRhLfQ5xS0q-N4tZWC8-TeRJ2hmpOTbtR9iDSDD-v-Bh3WHD6NONlSow",
  weeklyOverview: "https://lh3.googleusercontent.com/aida-public/AB6AXuBbnBdMaNJo027UXT0q3p2A9yjautn3XSvbtH0PiUf3N0CEem4L9ksGu7d_LeFCJBwm6c5iQPKGnzK8kBThLYhC1zb_-PNe8niCczyczAmgqicZgAl4sjnX7BQYXPfjsea49aWs222uWtgexRe30l1O7IbUYTDYmtAeK0nCO56exl6mkG9ahFyIjtkBaC-T9IN7jV8Qbl9u_IK9EjhHIXhaFu141A-yAytxmtw10I1TJXCeQYZMpP6V6fcfUUMpp_RiOJbR3S9ntLI",
  neuralLoad: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMOsNEWDtmMpfdN3REHE5TrExvJrBuWrGC4RKL8goBKcgTztQP24yHijVdjPMPMrrttToMoIyiEMn7rUJXb5QBEwCXCyDMBlNFF6MzO56LNBobuBWdX5tj2IfE3Mft55gIJ-_t9i6Qo9P3eCZMULCRUrvXa1Idhtto3L4yL2QLG_3rkxKT4EibTMx1x6narxOk-PewLwPZzaXYJy5Bi6RL-1ERfg_RganTAehmz1fPpskd2s2mJLFWUD25yEz82Q1EBrSFQXIwhio",
  vitalSigns: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBlH59NZ-W4NFmmYKx8KFbMXSxnYiCKUnQMkWXTbcdQxY4HpiKKPkm4CJwvqscC0WJA61eF_vR_GevnfewVWNdQIHWXkgiiLkv32thSqbZttYxUJrU5yRwzKUpKPRKzF7DeYAVrdaf71FzRLFc7je1lmSsshiAgFavZX9dny3fBtMBfSGDdYR7BNpUMf30eAVaNONgW8OKtKUUtU0IO4I_OK8nzTIM1WJFJSwlcqpjpwTWGPoRMPzM37dVUtFNddmBX15_NJCKXTI",
  curatedLibrary: "https://lh3.googleusercontent.com/aida-public/AB6AXuAl-QS1LYxpLwKfFzfb5ube4qpSrtjYnAunqfPORmSvFR69QP7zOqDpoFGKxCtYemywQGP3QWNap1ZpBo2yX0hX1TwYjD1xfNVpgZtF9eCk6KLO3pah2Q7Klh5ObWa4XZ_uKNWY2UdIZ-pcze9HyxMbKYiRRnLS5ClBSfa50XwCTVoF6mAqR1jiuPkLeR4Y7LGIc_G7JkbBCiAGsNfaSrXXLoSEAG6F0Et2eOiAl4hd2N8HYJLad6_oP3g51S3s84Vr3RVoC4HYn08",
  flashcards: "https://lh3.googleusercontent.com/aida-public/AB6AXuDzAUVztXCJoqfFyn6rKUq-yC8dh3QfI0Ah_ri3ilg6aPyvHDammnJxQjY0pXMpdEvrO9X7-9eHG2JV9hPNex8Ex6AkkeQVzu9Br3hCU2HpG-fKaFjp6D6QTZoaVdAagb3-bH9eCgbT9tWrWsV6NRAiHvZjOsfZPlA7csvzmYVADRYs69FEQG2_1ousRet_m6myzsjv9TRKw39XVHC7yekLPAt-3rdqS8aW4_n0MVwxyWeBJ6izjOHu2cG8H20K14luq_JV3Makx1E",
};
