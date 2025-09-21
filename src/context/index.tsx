import React, { ReactNode } from 'react';
import { ThemeProvider } from 'styled-components/native';
import { AuthProvider } from '@/context/AuthContext';
import { HabitsProvider } from '@/context/HabitsContext';
import { PortfolioProvider } from '@/context/PortfolioContext';
import { theme } from '@/components/common/constants/theme';

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {

  return (
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <PortfolioProvider>
          <HabitsProvider>
            {children}
          </HabitsProvider>
        </PortfolioProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};