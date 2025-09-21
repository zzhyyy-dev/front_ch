import { MOCK_HABITS, MOCK_STATS } from '@/components/common/constants/mockData';
import { Habit, Stats, ApiError } from '../types';

export class HabitsService {
  static async getHabits(): Promise<Habit[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...MOCK_HABITS]);
      }, 800);
    });
  }

  static async getHabitById(id: number): Promise<Habit> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const habit = MOCK_HABITS.find(h => h.id === id);
        if (habit) {
          resolve({ ...habit });
        } else {
          const error: ApiError = { message: 'Hábito não encontrado' };
          reject(error);
        }
      }, 500);
    });
  }

  static async getStats(): Promise<Stats> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ ...MOCK_STATS });
      }, 600);
    });
  }

  static async toggleHabitCompletion(habitId: number): Promise<Habit> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const habitIndex = MOCK_HABITS.findIndex(h => h.id === habitId);
        if (habitIndex !== -1) {
          const habit = MOCK_HABITS[habitIndex];
          habit.completed = !habit.completed;
          if (habit.completed) {
            habit.streak += 1;
          }
          habit.updatedAt = new Date();
          resolve({ ...habit });
        } else {
          const error: ApiError = { message: 'Hábito não encontrado' };
          reject(error);
        }
      }, 300);
    });
  }

  static async createHabit(habitData: Omit<Habit, 'id' | 'createdAt' | 'updatedAt'>): Promise<Habit> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newHabit: Habit = {
          ...habitData,
          id: Date.now(),
          createdAt: new Date(),
          updatedAt: new Date()
        };
        MOCK_HABITS.push(newHabit);
        resolve(newHabit);
      }, 500);
    });
  }

  static async updateHabit(id: number, habitData: Partial<Habit>): Promise<Habit> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const habitIndex = MOCK_HABITS.findIndex(h => h.id === id);
        if (habitIndex !== -1) {
          MOCK_HABITS[habitIndex] = {
            ...MOCK_HABITS[habitIndex],
            ...habitData,
            updatedAt: new Date()
          };
          resolve({ ...MOCK_HABITS[habitIndex] });
        } else {
          const error: ApiError = { message: 'Hábito não encontrado' };
          reject(error);
        }
      }, 500);
    });
  }

  static async deleteHabit(id: number): Promise<boolean> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const habitIndex = MOCK_HABITS.findIndex(h => h.id === id);
        if (habitIndex !== -1) {
          MOCK_HABITS.splice(habitIndex, 1);
          resolve(true);
        } else {
          const error: ApiError = { message: 'Hábito não encontrado' };
          reject(error);
        }
      }, 300);
    });
  }
}