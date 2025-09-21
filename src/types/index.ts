export interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
}

export interface Habit {
  id: number;
  name: string;
  description: string;
  frequency: 'Diário' | 'Semanal' | 'Mensal';
  category: string;
  streak: number;
  completed: boolean;
  color: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Stats {
  totalHabits: number;
  completedToday: number;
  weeklyCompletion: number;
  longestStreak: number;
  weeklyData: WeeklyData[];
}

export interface WeeklyData {
  day: string;
  completed: number;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface ApiError {
  message: string;
  code?: string;
}

export type RootStackParamList = {
  Auth: undefined;
  App: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type AppTabParamList = {
  Home: undefined;
  Habits: undefined;
  Stats: undefined;
  Profile: undefined;
};

export type AppStackParamList = {
  Main: NavigatorScreenParams<AppTabParamList> | undefined;
  Recommendations: undefined;
  HabitsScreen: { portfolioType: 'Conservador' | 'Balanceado' | 'Crescimento' | 'Agressivo' };
  PortfolioManager: undefined;
  HabitDetail: { habitId: number };
  AddHabit: undefined;
  EditHabit: { habitId: number };
};