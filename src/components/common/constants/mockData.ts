import { User, Habit, Stats } from '@/types';

export const MOCK_USER: User = {
  id: 1,
  name: 'Pedro Silva',
  email: 'pedro.silva@example.com',
  avatar: undefined
};

export const MOCK_HABITS: Habit[] = [
  {
    id: 1,
    name: 'Beber Água',
    description: 'Beber pelo menos 2 litros de água por dia',
    frequency: 'Diário',
    category: 'Saúde',
    streak: 7,
    completed: true,
    color: '#3498DB',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date()
  },
  {
    id: 2,
    name: 'Fazer Exercício',
    description: 'Praticar atividade física por 30 minutos',
    frequency: 'Diário',
    category: 'Fitness',
    streak: 3,
    completed: false,
    color: '#E74C3C',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date()
  },
  {
    id: 3,
    name: 'Meditar',
    description: 'Meditar por 10 minutos',
    frequency: 'Diário',
    category: 'Bem-estar',
    streak: 12,
    completed: true,
    color: '#9B59B6',
    createdAt: new Date('2023-12-20'),
    updatedAt: new Date()
  },
  {
    id: 4,
    name: 'Ler',
    description: 'Ler por pelo menos 15 minutos',
    frequency: 'Diário',
    category: 'Educação',
    streak: 5,
    completed: false,
    color: '#F39C12',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date()
  }
];

export const MOCK_STATS: Stats = {
  totalHabits: 4,
  completedToday: 2,
  weeklyCompletion: 75,
  longestStreak: 12,
  weeklyData: [
    { day: 'Seg', completed: 3 },
    { day: 'Ter', completed: 4 },
    { day: 'Qua', completed: 2 },
    { day: 'Qui', completed: 4 },
    { day: 'Sex', completed: 3 },
    { day: 'Sáb', completed: 2 },
    { day: 'Dom', completed: 2 }
  ]
};