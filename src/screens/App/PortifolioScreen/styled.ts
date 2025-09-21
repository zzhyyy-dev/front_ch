import styled from 'styled-components/native';

const darkTheme = {
  background: '#000000',
  surface: '#1a1a1a',
  text: {
    primary: '#FFFFFF',
    secondary: '#888888',
    light: '#666666'
  },
  primary: '#3A8DFF',
  success: '#00D4AA',
  warning: '#FFB800',
  border: '#333333',
  accent: '#FF6B6B'
};

export const Container = styled.View`
  flex: 1;
  background-color: ${darkTheme.background};
`;

export const SafeArea = styled.SafeAreaView`
  flex: 1;
`;

export const ScrollContainer = styled.ScrollView`
  flex: 1;
  padding: 0px 16px;
`;

export const EmptyState = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: 40px 20px;
`;

export const EmptyIcon = styled.Text`
  font-size: 80px;
  margin-bottom: 20px;
`;

export const EmptyTitle = styled.Text`
  font-size: 24px;
  font-weight: bold;
  color: #F8F8F8;
  margin-bottom: 12px;
  text-align: center;
`;

export const EmptyDescription = styled.Text`
  font-size: 16px;
  color: #A9A9A9;
  text-align: center;
  line-height: 22px;
  margin-bottom: 40px;
`;

export const CreateButton = styled.TouchableOpacity`
  background-color: #2196F3;
  padding: 16px 32px;
  border-radius: 12px;
  width: 100%;
  max-width: 280px;
`;

export const CreateButtonText = styled.Text`
  color: #FFFFFF;
  font-size: 16px;
  font-weight: bold;
  text-align: center;
`;

export const StrategyBadge = styled.View`
  background-color: #1D1D1D;
  border-radius: 12px;
  padding: 16px;
  margin: 0 20px 20px 20px;
  border-left-width: 4px;
  border-left-color: #2196F3;
`;

export const StrategyTitle = styled.Text`
  font-size: 12px;
  color: #A9A9A9;
  text-transform: uppercase;
  font-weight: 600;
  margin-bottom: 4px;
`;

export const StrategyName = styled.Text`
  font-size: 16px;
  color: #F8F8F8;
  font-weight: bold;
  margin-bottom: 4px;
`;

export const StrategyDate = styled.Text`
  font-size: 12px;
  color: #A9A9A9;
`;

export const CategoryPercentage = styled.Text`
  font-size: 12px;
  color: #A9A9A9;
  font-weight: 600;
  margin-left: auto;
`;

export const StrategyInfoSection = styled.View`
  background-color: #1D1D1D;
  border-radius: 12px;
  padding: 20px;
  margin: 20px 20px 40px 20px;
`;

export const StrategyInfoTitle = styled.Text`
  font-size: 18px;
  color: #F8F8F8;
  font-weight: bold;
  margin-bottom: 12px;
`;

export const StrategyInfoText = styled.Text`
  font-size: 14px;
  color: #E0E0E0;
  line-height: 20px;
  margin-bottom: 20px;
`;

export const FactorsList = styled.View``;

export const FactorsTitle = styled.Text`
  font-size: 16px;
  color: #F8F8F8;
  font-weight: bold;
  margin-bottom: 12px;
`;

export const FactorItem = styled.View`
  flex-direction: row;
  align-items: flex-start;
  margin-bottom: 8px;
`;

export const FactorDot = styled.Text`
  color: #2196F3;
  font-size: 16px;
  margin-right: 12px;
  margin-top: 2px;
`;

export const FactorText = styled.Text`
  font-size: 14px;
  color: #E0E0E0;
  flex: 1;
  line-height: 18px;
`;

export const Header = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0px 24px 0px;
`;

export const Title = styled.Text`
  font-size: 24px;
  font-weight: bold;
  color: ${darkTheme.text.primary};
  flex: 1;
  text-align: center;
`;

export const MenuButton = styled.TouchableOpacity`
  padding: 8px;
`;

export const MenuIcon = styled.Text`
  font-size: 24px;
  color: ${darkTheme.text.secondary};
  transform: rotate(90deg);
`;

export const ChartSection = styled.View`
  margin-bottom: 32px;
`;

export const CompositionSection = styled.View`
  background-color: #1D1D1D;
  border-radius: 12px;
  padding: 16px;
  margin: 0 20px 20px 20px;
  border-left-width: 4px;
  border-left-color: #F59E0B;
`;

export const CompositionTitle = styled.Text`
  font-size: 16px;
  color: #F8F8F8;
  font-weight: bold;
  margin-bottom: 12px;
`;

export const CompositionItem = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

export const CompositionType = styled.Text`
  font-size: 14px;
  color: #E0E0E0;
`;

export const CompositionWeight = styled.Text`
  font-size: 14px;
  font-weight: bold;
  color: #F59E0B;
`;

export const StrategyComponent = styled.View`
  background-color: #2A2A2A;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
`;

export const ComponentHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
`;

export const ComponentType = styled.Text`
  font-size: 12px;
  color: #A9A9A9;
  font-weight: 600;
  text-transform: uppercase;
`;

export const ComponentWeight = styled.Text`
  font-size: 12px;
  color: #2196F3;
  font-weight: bold;
`;

export const ComponentTitle = styled.Text`
  font-size: 14px;
  color: #E0E0E0;
`;

export const AddStrategyButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  background-color: #1D1D1D;
  border: 2px dashed #424242;
  border-radius: 12px;
  padding: 16px;
  margin: 20px 20px 40px 20px;
`;

export const AddStrategyIcon = styled.Text`
  font-size: 20px;
  color: #2196F3;
  margin-right: 8px;
`;

export const AddStrategyText = styled.Text`
  font-size: 16px;
  color: #2196F3;
  font-weight: 600;
`;

export const ChartContainer = styled.View`
  background-color: ${darkTheme.surface};
  border-radius: 16px;
  padding: 24px;
  align-items: center;
  justify-content: center;
`;

export const CategoryLegend = styled.View`
  flex-direction: row;
  justify-content: space-around;
  width: 100%;
  margin-top: 24px;
`;

export const CategoryItem = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const CategoryDot = styled.View<{ color: string }>`
  width: 12px;
  height: 12px;
  border-radius: 6px;
  background-color: ${({ color }) => color};
  margin-right: 8px;
`;

export const CategoryText = styled.Text`
  font-size: 12px;
  color: ${darkTheme.text.primary};
  font-weight: 500;
`;

export const TotalValueSection = styled.View`
  margin-bottom: 24px;
`;

export const TotalValueCard = styled.View`
  background-color: ${darkTheme.surface};
  border-radius: 16px;
  padding: 24px;
  align-items: center;
`;

export const TotalValueLabel = styled.Text`
  font-size: 14px;
  color: ${darkTheme.text.secondary};
  margin-bottom: 8px;
`;

export const TotalValueAmount = styled.Text`
  font-size: 32px;
  font-weight: bold;
  color: ${darkTheme.text.primary};
  margin-bottom: 12px;
`;

export const TotalReturnContainer = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const TotalReturn = styled.Text<{ positive: boolean }>`
  font-size: 18px;
  font-weight: 600;
  color: ${({ positive }) => positive ? darkTheme.success : darkTheme.accent};
  margin-right: 8px;
`;

export const TotalReturnValue = styled.Text`
  font-size: 16px;
  color: ${darkTheme.text.secondary};
`;

export const AssetsSection = styled.View`
  margin-bottom: 32px;
`;

export const AssetsSectionHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

export const AssetsTitle = styled.Text`
  font-size: 18px;
  font-weight: 600;
  color: ${darkTheme.text.primary};
`;

export const FilterButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  background-color: ${darkTheme.border};
  border-radius: 8px;
  padding: 8px 12px;
`;

export const FilterText = styled.Text`
  font-size: 12px;
  color: ${darkTheme.text.secondary};
  margin-right: 4px;
`;

export const FilterIcon = styled.Text`
  font-size: 12px;
  color: ${darkTheme.text.secondary};
`;

export const AssetCard = styled.View`
  background-color: ${darkTheme.surface};
  border-radius: 12px;
  padding: 16px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`;

export const AssetLeft = styled.View`
  flex-direction: row;
  align-items: center;
  flex: 1;
`;

export const AssetColor = styled.View<{ color: string }>`
  width: 12px;
  height: 12px;
  border-radius: 6px;
  background-color: ${({ color }) => color};
  margin-right: 12px;
`;

export const AssetInfo = styled.View`
  flex: 1;
`;

export const AssetName = styled.Text`
  font-size: 16px;
  font-weight: 600;
  color: ${darkTheme.text.primary};
  margin-bottom: 2px;
`;

export const AssetCategory = styled.Text`
  font-size: 12px;
  color: ${darkTheme.text.secondary};
`;

export const AssetRight = styled.View`
  align-items: flex-end;
`;

export const AssetValue = styled.Text`
  font-size: 14px;
  color: ${darkTheme.text.primary};
  font-weight: 500;
  margin-bottom: 2px;
`;

export const AssetPercentage = styled.Text<{ positive: boolean }>`
  font-size: 12px;
  font-weight: 600;
  color: ${({ positive }) => positive ? darkTheme.success : darkTheme.accent};
`;