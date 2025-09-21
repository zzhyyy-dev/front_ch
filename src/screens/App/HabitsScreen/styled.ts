import styled from 'styled-components/native';

const darkTheme = {
  background: '#121212',
  surface: '#1D1D1D',
  surfaceElevated: '#2A2A2A',
  text: {
    primary: '#F8F8F8',
    secondary: '#E0E0E0',
    muted: '#A9A9A9'
  },
  primary: '#2196F3',
  success: '#4CAF50',
  warning: '#FFC107',
  border: '#424242',
  progressTrack: '#424242'
};

export const Container = styled.View`
  flex: 1;
  background-color: ${darkTheme.background};
`;

export const SafeArea = styled.SafeAreaView`
  flex: 1;
`;

export const Header = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding: 15px 0;
  position: relative;
`;

export const ExistingPortfolioNotice = styled.View`
  background-color: #2A2A2A;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 20px;
  flex-direction: row;
  align-items: flex-start;
  border-left-width: 4px;
  border-left-color: #2196F3;
`;

export const NoticeIcon = styled.Text`
  font-size: 20px;
  margin-right: 12px;
`;

export const NoticeText = styled.Text`
  font-size: 14px;
  color: #E0E0E0;
  line-height: 18px;
  flex: 1;
`;

export const BackArrow = styled.TouchableOpacity`
  position: absolute;
  left: 15px;
  padding: 5px;
`;

export const BackArrowText = styled.Text`
  font-size: 24px;
  color: ${darkTheme.text.secondary};
`;

export const HeaderTitle = styled.Text`
  font-size: 20px;
  color: ${darkTheme.text.secondary};
  font-weight: 500;
`;

export const ScrollContainer = styled.ScrollView`
  flex: 1;
  padding: 0 15px 20px 15px;
`;

export const Card = styled.View`
  background-color: ${darkTheme.surface};
  border-radius: 12px;
  padding: 18px;
  margin-bottom: 15px;
`;

export const CardHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 15px;
`;

export const CardTitleGroup = styled.View`
  flex: 1;
`;

export const CompositionCard = styled.View`
  background-color: #2A2A2A;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 20px;
  border-left-width: 4px;
  border-left-color: #2196F3;
`;

export const CompositionTitle = styled.Text`
  font-size: 16px;
  font-weight: bold;
  color: #F8F8F8;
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
  color: #2196F3;
`;

export const ExistingNotice = styled.Text`
  font-size: 12px;
  color: #FFC107;
  margin-top: 8px;
  font-style: italic;
`;

export const CardTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: ${darkTheme.text.primary};
  margin-bottom: 4px;
`;

export const CardSubtitle = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const Tag = styled.View<{ type: 'green' | 'yellow' }>`
  padding: 2px 7px;
  border-radius: 6px;
  margin-right: 8px;
  background-color: ${({ type }) =>
    type === 'green' ? darkTheme.success : darkTheme.warning};
`;

export const TagText = styled.Text<{ type: 'green' | 'yellow' }>`
  font-size: 11px;
  font-weight: bold;
  color: ${({ type }) =>
    type === 'green' ? '#FFFFFF' : '#121212'};
`;

export const SubtitleText = styled.Text`
  font-size: 13px;
  color: ${darkTheme.text.muted};
`;

export const Confidence = styled.View`
  align-items: flex-end;
`;

export const ConfidenceLabel = styled.Text`
  font-size: 13px;
  color: ${darkTheme.text.muted};
`;

export const ConfidenceValue = styled.Text`
  font-weight: bold;
  color: ${darkTheme.text.primary};
  margin-top: 2px;
  font-size: 13px;
`;

export const SectionTitle = styled.Text`
  font-size: 15px;
  font-weight: bold;
  color: ${darkTheme.text.primary};
  margin-bottom: 12px;
`;

export const AssetAllocation = styled.View`
  margin-bottom: 20px;
`;

export const AllocationItem = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 8px;
`;

export const AllocationLabel = styled.Text`
  width: 80px;
  font-size: 13px;
  color: ${darkTheme.text.secondary};
`;

export const ProgressBarContainer = styled.View`
  flex: 1;
  height: 6px;
  background-color: ${darkTheme.progressTrack};
  border-radius: 3px;
  margin-right: 12px;
`;

export const ProgressBar = styled.View<{ width: number }>`
  height: 100%;
  width: ${({ width }) => width}%;
  background-color: ${darkTheme.primary};
  border-radius: 3px;
`;

export const AllocationPercentage = styled.Text`
  font-size: 13px;
  font-weight: bold;
  color: ${darkTheme.text.secondary};
  width: 35px;
  text-align: right;
`;

export const InfoSection = styled.View`
  background-color: ${darkTheme.surfaceElevated};
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 20px;
`;

export const InfoHeader = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 10px;
`;

export const InfoIcon = styled.Text`
  color: ${darkTheme.primary};
  font-size: 18px;
  margin-right: 8px;
`;

export const InfoTitle = styled.Text`
  font-size: 15px;
  font-weight: bold;
  color: ${darkTheme.text.primary};
`;

export const InfoDescription = styled.Text`
  font-size: 13px;
  line-height: 18px;
  color: ${darkTheme.text.muted};
`;

export const FactorsList = styled.View`
  margin-bottom: 20px;
`;

export const FactorItem = styled.View`
  flex-direction: row;
  align-items: flex-start;
  margin-bottom: 8px;
`;

export const FactorCheckmark = styled.Text<{ type: 'green' | 'yellow' }>`
  margin-right: 10px;
  font-size: 14px;
  line-height: 18px;
  color: ${({ type }) =>
    type === 'green' ? darkTheme.success : darkTheme.warning};
`;

export const FactorText = styled.Text`
  font-size: 13px;
  color: ${darkTheme.text.muted};
  flex: 1;
  line-height: 18px;
`;

export const AcceptButton = styled.TouchableOpacity`
  width: 100%;
  background-color: ${darkTheme.primary};
  padding: 14px 20px;
  border-radius: 10px;
  align-items: center;
`;

export const AcceptButtonText = styled.Text`
  color: #FFFFFF;
  font-size: 16px;
  font-weight: bold;
`;

export const Title = styled.Text`
  font-size: 32px;
  font-weight: 700;
  color: ${darkTheme.text.primary};
  margin-bottom: 8px;
  letter-spacing: -0.5px;
`;

export const Subtitle = styled.Text`
  font-size: 16px;
  color: ${darkTheme.text.secondary};
  line-height: 22px;
`;

export const RecommendationCard = styled.View`
  background-color: ${darkTheme.surface};
  border-radius: 20px;
  padding: 24px;
  margin-bottom: 20px;
  position: relative;
`;

export const CompletionBadge = styled.View`
  position: absolute;
  top: 20px;
  right: 20px;
  padding: 6px 12px;
  border-radius: 16px;
`;

export const CompletionText = styled.Text`
  color: ${darkTheme.text.primary};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.5px;
`;

export const RecommendationHeader = styled.View`
  margin-bottom: 24px;
  padding-right: 80px;
`;

export const RecommendationTitle = styled.Text`
  font-size: 22px;
  font-weight: 700;
  color: ${darkTheme.text.primary};
  margin-bottom: 12px;
  line-height: 28px;
  letter-spacing: -0.3px;
`;

export const RecommendationTags = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  gap: 8px;
`;

export const AllocationSection = styled.View`
  margin-bottom: 24px;
  background-color: ${darkTheme.surfaceElevated};
  padding: 20px;
  border-radius: 16px;
`;

export const AllocationTitle = styled.Text`
  font-size: 16px;
  font-weight: 700;
  color: ${darkTheme.text.primary};
  margin-bottom: 16px;
  letter-spacing: -0.2px;
`;

export const AllocationBar = styled.View`
  height: 12px;
  background-color: ${darkTheme.progressTrack};
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 16px;
  flex-direction: row;
`;

export const AllocationSegment = styled.View<{ width: number; color: string }>`
  height: 100%;
  width: ${({ width }) => width}%;
  background-color: ${({ color }) => color};
`;

export const AllocationLegend = styled.View`
  gap: 12px;
`;

export const LegendItem = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export const LegendLeft = styled.View`
  flex-direction: row;
  align-items: center;
  flex: 1;
`;

export const LegendColor = styled.View<{ color: string }>`
  width: 12px;
  height: 12px;
  border-radius: 6px;
  background-color: ${({ color }) => color};
  margin-right: 12px;
`;

export const LegendText = styled.Text`
  font-size: 14px;
  color: ${darkTheme.text.secondary};
  font-weight: 500;
  flex: 1;
`;

export const LegendPercentage = styled.Text`
  font-size: 14px;
  font-weight: 700;
  color: ${darkTheme.text.primary};
`;

export const ReasonSection = styled.View`
  margin-bottom: 24px;
  background-color: ${darkTheme.surfaceElevated};
  padding: 20px;
  border-radius: 16px;
  border-left-width: 4px;
  border-left-color: ${darkTheme.warning};
`;

export const ReasonTitle = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 12px;
`;

export const ReasonIcon = styled.Text`
  margin-right: 12px;
  font-size: 20px;
`;

export const ReasonTitleText = styled.Text`
  font-size: 16px;
  font-weight: 700;
  color: ${darkTheme.text.primary};
  letter-spacing: -0.2px;
`;

export const ReasonText = styled.Text`
  font-size: 14px;
  color: ${darkTheme.text.secondary};
  line-height: 20px;
  font-weight: 400;
`;

export const FactorsContainer = styled.View`
  margin-bottom: 24px;
`;

export const FactorsTitle = styled.Text`
  font-size: 16px;
  font-weight: 700;
  color: ${darkTheme.text.primary};
  margin-bottom: 16px;
  letter-spacing: -0.2px;
`;

export const FactorCheck = styled.Text`
  color: ${darkTheme.success};
  margin-right: 12px;
  font-size: 16px;
  font-weight: 700;
  margin-top: 2px;
`;

export const ActionButton = styled.TouchableOpacity`
  background-color: ${darkTheme.primary};
  border-radius: 16px;
  padding: 16px 24px;
  align-items: center;
  margin-top: 8px;
`;

export const ActionButtonText = styled.Text`
  color: ${darkTheme.text.primary};
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.5px;
`;

export const TimeLimitBadge = styled.View`
  background-color: ${darkTheme.warning};
  padding: 8px 16px;
  border-radius: 16px;
  align-self: flex-start;
  margin-top: 16px;
`;

export const TimeLimitText = styled.Text`
  color: ${darkTheme.text.primary};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.5px;
`;

export const BackButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  padding: 12px 20px;
  background-color: ${darkTheme.surface};
  border-radius: 16px;
  margin-bottom: 8px;
  align-self: flex-start;
`;

export const BackButtonText = styled.Text`
  color: ${darkTheme.primary};
  font-size: 16px;
  font-weight: 600;
  margin-left: 8px;
`;

export const BackIcon = styled.Text`
  color: ${darkTheme.primary};
  font-size: 20px;
  font-weight: 700;
`;

export const StatsContainer = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-top: 16px;
  padding: 16px;
  background-color: ${darkTheme.surface};
  border-radius: 16px;
`;

export const StatItem = styled.View`
  align-items: center;
  flex: 1;
`;

export const StatNumber = styled.Text`
  font-size: 20px;
  font-weight: 700;
  color: ${darkTheme.primary};
  margin-bottom: 4px;
`;

export const StatLabel = styled.Text`
  font-size: 12px;
  color: ${darkTheme.text.muted};
  text-align: center;
  font-weight: 500;
`;