import { useState, useEffect, useCallback } from 'react';
import { HabitsService } from '../services/habits';
import { Habit, ApiError } from '../types';

interface UseHabitsReturn {
  habits: Habit[];
  isLoading: boolean;
  error: string | null;
  refreshHabits: () => Promise<void>;
  toggleHabitCompletion: (habitId: number) => Promise<void>;
}

export const useHabits = (): UseHabitsReturn => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHabits = useCallback(async (): Promise<void> => {
    try {
      setIsLoading(true);
      setError(null);
      const habitsData = await HabitsService.getHabits();
      setHabits(habitsData);
    } catch (error) {
      const apiError = error as ApiError;
      setError(apiError.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const toggleHabitCompletion = async (habitId: number): Promise<void> => {
    try {
      const updatedHabit = await HabitsService.toggleHabitCompletion(habitId);
      setHabits(prevHabits =>
        prevHabits.map(habit =>
          habit.id === habitId ? updatedHabit : habit
        )
      );
    } catch (error) {
      const apiError = error as ApiError;
      setError(apiError.message);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, [fetchHabits]);

  return {
    habits,
    isLoading,
    error,
    refreshHabits: fetchHabits,
    toggleHabitCompletion
  };
};