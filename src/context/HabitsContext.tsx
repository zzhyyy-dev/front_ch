import React, { createContext, useContext, ReactNode } from 'react';
import { useHabits } from '../hooks/useHabits';
import { Habit } from '../types';

interface HabitsContextData {
  habits: Habit[];
  isLoading: boolean;
  error: string | null;
  refreshHabits: () => Promise<void>;
  toggleHabitCompletion: (habitId: number) => Promise<void>;
}

interface HabitsProviderProps {
  children: ReactNode;
}

const HabitsContext = createContext<HabitsContextData>({} as HabitsContextData);

export const HabitsProvider: React.FC<HabitsProviderProps> = ({ children }) => {
  const habits = useHabits();

  return (
    <HabitsContext.Provider value={habits}>
      {children}
    </HabitsContext.Provider>
  );
};

export const useHabitsContext = (): HabitsContextData => {
  const context = useContext(HabitsContext);

  if (!context) {
    throw new Error('useHabitsContext must be used within a HabitsProvider');
  }

  return context;
};