import React, { createContext, useContext, ReactNode, useEffect, useState } from 'react';
import { StorageService } from '@/services/storage';

export interface PortfolioRecommendation {
  id: number;
  title: string;
  tags: string[];
  completion: number;
  allocation: {
    name: string;
    percentage: number;
    color: string;
  }[];
  reason: string;
  factors: string[];
  hasTimeLimit: boolean;
  timeLimit?: string;
}

export type PortfolioType = 'Conservador' | 'Balanceado' | 'Crescimento' | 'Agressivo';

interface CombinedAllocation {
  name: string;
  percentage: number;
  color: string;
  totalValue: number;
}

interface CombinedPortfolio {
  id: string;
  portfolios: {
    type: PortfolioType;
    recommendation: PortfolioRecommendation;
    dateAdded: string;
    weight: number;
  }[];
  combinedAllocation: CombinedAllocation[];
  totalValue: number;
  lastUpdated: string;
  isActive: boolean;
}

interface PortfolioContextData {
  combinedPortfolio: CombinedPortfolio | null;
  hasCombinedPortfolio: boolean;
  isLoading: boolean;
  addToPortfolio: (portfolioType: PortfolioType, recommendation: PortfolioRecommendation, weight?: number) => Promise<void>;
  removeFromPortfolio: (portfolioType: PortfolioType) => Promise<void>;
  clearPortfolio: () => Promise<void>;
  getPortfolioComposition: () => { type: PortfolioType; weight: number; title: string }[];
  updatePortfolioWeight: (portfolioType: PortfolioType, newWeight: number) => Promise<void>;
}

interface PortfolioProviderProps {
  children: ReactNode;
}

const STORAGE_KEYS = {
  COMBINED_PORTFOLIO: '@combined_portfolio',
};

const PortfolioContext = createContext<PortfolioContextData>({} as PortfolioContextData);

export const PortfolioProvider: React.FC<PortfolioProviderProps> = ({ children }) => {
  const [combinedPortfolio, setCombinedPortfolio] = useState<CombinedPortfolio | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPortfolioFromStorage();
  }, []);

  const loadPortfolioFromStorage = async () => {
    try {
      setIsLoading(true);

      const portfolioData = await StorageService.getItem(STORAGE_KEYS.COMBINED_PORTFOLIO);
      if (portfolioData) {
        const portfolio = JSON.parse(portfolioData);
        setCombinedPortfolio(portfolio);
      }
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };

  const combineAllocations = (portfolios: CombinedPortfolio['portfolios']): CombinedAllocation[] => {
    const allocationMap = new Map<string, CombinedAllocation>();
    const totalWeight = portfolios.reduce((sum, p) => sum + p.weight, 0);

    portfolios.forEach(portfolio => {
      const normalizedWeight = portfolio.weight / totalWeight;

      portfolio.recommendation.allocation.forEach(allocation => {
        const key = allocation.name;
        const weightedPercentage = allocation.percentage * normalizedWeight;

        if (allocationMap.has(key)) {
          const existing = allocationMap.get(key)!;
          existing.percentage += weightedPercentage;
          existing.totalValue += weightedPercentage * 1000;
        } else {
          allocationMap.set(key, {
            name: allocation.name,
            percentage: weightedPercentage,
            color: allocation.color,
            totalValue: weightedPercentage * 1000,
          });
        }
      });
    });

    return Array.from(allocationMap.values()).sort((a, b) => b.percentage - a.percentage);
  };

  const addToPortfolio = async (portfolioType: PortfolioType, recommendation: PortfolioRecommendation, weight: number = 50) => {
    try {


      let updatedPortfolio: CombinedPortfolio;

      if (!combinedPortfolio) {
        updatedPortfolio = {
          id: `combined_${Date.now()}`,
          portfolios: [{
            type: portfolioType,
            recommendation,
            dateAdded: new Date().toISOString(),
            weight: 100,
          }],
          combinedAllocation: recommendation.allocation.map(alloc => ({
            ...alloc,
            totalValue: alloc.percentage * 1000,
          })),
          totalValue: 100000,
          lastUpdated: new Date().toISOString(),
          isActive: true,
        };
      } else {
        const existingIndex = combinedPortfolio.portfolios.findIndex(p => p.type === portfolioType);

        let updatedPortfolios = [...combinedPortfolio.portfolios];

        if (existingIndex >= 0) {
          updatedPortfolios[existingIndex] = {
            type: portfolioType,
            recommendation,
            dateAdded: new Date().toISOString(),
            weight: updatedPortfolios[existingIndex].weight,
          };
        } else {
          const currentTotalWeight = combinedPortfolio.portfolios.reduce((sum, p) => sum + p.weight, 0);
          const newWeight = weight;
          const adjustmentFactor = (100 - newWeight) / currentTotalWeight;

          updatedPortfolios = updatedPortfolios.map(p => ({
            ...p,
            weight: p.weight * adjustmentFactor,
          }));

          updatedPortfolios.push({
            type: portfolioType,
            recommendation,
            dateAdded: new Date().toISOString(),
            weight: newWeight,
          });
        }

        updatedPortfolio = {
          ...combinedPortfolio,
          portfolios: updatedPortfolios,
          combinedAllocation: combineAllocations(updatedPortfolios),
          lastUpdated: new Date().toISOString(),
        };
      }

      setCombinedPortfolio(updatedPortfolio);
      await StorageService.setItem(STORAGE_KEYS.COMBINED_PORTFOLIO, JSON.stringify(updatedPortfolio));

    } catch (error) {
      throw error;
    }
  };

  const removeFromPortfolio = async (portfolioType: PortfolioType) => {
    try {
      if (!combinedPortfolio) return;

      const updatedPortfolios = combinedPortfolio.portfolios.filter(p => p.type !== portfolioType);

      if (updatedPortfolios.length === 0) {
        setCombinedPortfolio(null);
        await StorageService.removeItem(STORAGE_KEYS.COMBINED_PORTFOLIO);
        return;
      }

      const totalWeight = updatedPortfolios.reduce((sum, p) => sum + p.weight, 0);
      const rebalancedPortfolios = updatedPortfolios.map(p => ({
        ...p,
        weight: (p.weight / totalWeight) * 100,
      }));

      const updatedPortfolio: CombinedPortfolio = {
        ...combinedPortfolio,
        portfolios: rebalancedPortfolios,
        combinedAllocation: combineAllocations(rebalancedPortfolios),
        lastUpdated: new Date().toISOString(),
      };

      setCombinedPortfolio(updatedPortfolio);
      await StorageService.setItem(STORAGE_KEYS.COMBINED_PORTFOLIO, JSON.stringify(updatedPortfolio));
    } catch (error) {
      throw error;
    }
  };

  const updatePortfolioWeight = async (portfolioType: PortfolioType, newWeight: number) => {
    try {
      if (!combinedPortfolio) return;

      const portfolioIndex = combinedPortfolio.portfolios.findIndex(p => p.type === portfolioType);
      if (portfolioIndex === -1) return;

      const updatedPortfolios = [...combinedPortfolio.portfolios];
      const oldWeight = updatedPortfolios[portfolioIndex].weight;
      const weightDifference = newWeight - oldWeight;

      updatedPortfolios[portfolioIndex].weight = newWeight;

      const otherPortfolios = updatedPortfolios.filter((_, index) => index !== portfolioIndex);
      if (otherPortfolios.length > 0) {
        const adjustmentPerPortfolio = -weightDifference / otherPortfolios.length;
        otherPortfolios.forEach(portfolio => {
          const index = updatedPortfolios.findIndex(p => p.type === portfolio.type);
          updatedPortfolios[index].weight = Math.max(0, updatedPortfolios[index].weight + adjustmentPerPortfolio);
        });
      }

      const updatedPortfolio: CombinedPortfolio = {
        ...combinedPortfolio,
        portfolios: updatedPortfolios,
        combinedAllocation: combineAllocations(updatedPortfolios),
        lastUpdated: new Date().toISOString(),
      };

      setCombinedPortfolio(updatedPortfolio);
      await StorageService.setItem(STORAGE_KEYS.COMBINED_PORTFOLIO, JSON.stringify(updatedPortfolio));
    } catch (error) {
      throw error;
    }
  };

  const clearPortfolio = async () => {
    try {
      setCombinedPortfolio(null);
      await StorageService.removeItem(STORAGE_KEYS.COMBINED_PORTFOLIO);
    } catch (error) {
      throw error;
    }
  };

  const getPortfolioComposition = () => {
    if (!combinedPortfolio) return [];

    return combinedPortfolio.portfolios.map(p => ({
      type: p.type,
      weight: p.weight,
      title: p.recommendation.title,
    }));
  };

  const hasCombinedPortfolio = combinedPortfolio !== null;


  return (
    <PortfolioContext.Provider
      value={{
        combinedPortfolio,
        hasCombinedPortfolio,
        isLoading,
        addToPortfolio,
        removeFromPortfolio,
        clearPortfolio,
        getPortfolioComposition,
        updatePortfolioWeight,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolioContext = (): PortfolioContextData => {
  const context = useContext(PortfolioContext);

  if (!context) {
    throw new Error('usePortfolioContext must be used within a PortfolioProvider');
  }

  return context;
};