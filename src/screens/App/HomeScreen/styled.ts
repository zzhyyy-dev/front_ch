import styled from 'styled-components/native';

export const Container = styled.View`
  flex: 1;
  background-color: #000;
`;

export const SafeArea = styled.SafeAreaView`
  flex: 1;
`;

export const ScrollContainer = styled.ScrollView`
  flex: 1;
`;

export const CompositionSummary = styled.View`
  background-color: #2A2A2A;
  border-radius: 8px;
  padding: 12px;
  margin-top: 12px;
`;

export const CompositionTitle = styled.Text`
  font-size: 12px;
  color: #A9A9A9;
  font-weight: 600;
  margin-bottom: 8px;
  text-transform: uppercase;
`;

export const CompositionItem = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 4px;
`;

export const CompositionDot = styled.View`
  width: 6px;
  height: 6px;
  border-radius: 3px;
  background-color: #3A8DFF;
  margin-right: 8px;
`;

export const CompositionText = styled.Text`
  font-size: 12px;
  color: #E0E0E0;
`;

export const Header = styled.View`
  padding: 20px 16px 0 16px; 
`;

export const GreetingContainer = styled.View`
  flex-direction: row;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 24px; 
`;

export const GreetingWrapper = styled.View`
  flex-direction: column;
`;

export const Greeting = styled.Text`
  font-size: 18px;
  color: #fff;
  margin-bottom: 4px; 
`;

export const UserName = styled.Text`
  font-size: 18px;
  color: #fff;
  font-weight: bold;
`;

export const LevelBadge = styled.View`
  background-color: #00D4AA;
  border-radius: 12px;
  padding: 6px 12px; 
`;

export const LevelText = styled.Text`
  color: #000;
  font-size: 12px;
  font-weight: 600;
`;

export const BalanceCard = styled.View`
  background-color: #1a1a1a;
  border-radius: 16px;
  padding: 24px; 
  margin: 0 16px 32px 16px; 
`;

export const BalanceLabel = styled.Text`
  color: #888;
  font-size: 14px;
  margin-bottom: 8px;
`;

export const BalanceValue = styled.Text`
  color: #fff;
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 20px; 
`;

export const PerformanceContainer = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 24px; 
`;

export const PerformanceItem = styled.View`
  align-items: center;
`;

export const PerformanceLabel = styled.Text`
  color: #888;
  font-size: 12px;
  margin-bottom: 6px; 
`;

export const PerformanceValue = styled.Text<{ positive: boolean }>`
  color: ${({ positive }) => (positive ? '#00D4AA' : '#FF6B6B')};
  font-size: 14px;
  font-weight: 600;
`;

export const ViewPortfolioButton = styled.TouchableOpacity`
  background-color: transparent;
  border: 1px solid #333;
  border-radius: 8px;
  padding: 14px; 
  align-items: center;
`;

export const ViewPortfolioText = styled.Text`
  color: #00D4AA;
  font-size: 14px;
  font-weight: 600;
`;

export const SectionTitle = styled.Text`
  color: #fff;
  font-size: 18px;
  font-weight: 600;
  margin: 0 16px 16px 16px; 
`;

export const QuickActionsContainer = styled.View`
  margin-bottom: 2px; 
`;

export const QuickActionCard = styled.TouchableOpacity`
  background-color: #1a1a1a;
  border-radius: 12px;
  padding: 20px; 
  margin: 0 16px 12px 16px;
  flex-direction: row;
  align-items: center;
`;

export const QuickActionContent = styled.View`
  flex: 1;
`;

export const QuickActionHeader = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 6px; 
`;

export const QuickActionIcon = styled.Text`
  font-size: 24px;
  margin-right: 12px; 
`;

export const QuickActionTitle = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: 600;
`;

export const QuickActionSubtitle = styled.Text`
  color: #888;
  font-size: 12px;
  margin-left: 36px; 
`;

export const ChevronIcon = styled.Text`
  color: #888;
  font-size: 24px;
  margin-left: 12px; 
`;

export const LevelContainer = styled.View`
  margin: 0 16px 24px 16px; 
  background-color: #1a1a1a;
  border-radius: 12px;
  padding: 12px; 
`;

export const LevelHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 11px; 
`;

export const LevelTitle = styled.Text`
  color: #fff;
  font-size: 18px;
  font-weight: 600;
`;

export const LevelPoints = styled.Text`
  color: #fff;
  font-size: 14px;
  font-weight: 400;
`;

export const LevelProgressBar = styled.View`
  height: 6px; 
  background-color: #333;
  border-radius: 3px;
  margin-bottom: 12px; 
`;

export const LevelProgressFill = styled.View<{ progress: number }>`
  height: 100%;
  width: ${({ progress }) => progress}%;
  background-color: #4A90E2; 
  border-radius: 3px;
`;

export const LevelNextText = styled.Text`
  color: #A0A0A0;
  font-size: 12px;
  text-align: center;
`;
