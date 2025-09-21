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

export const Header = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0px 24px 0px;
`;

export const Title = styled.Text`
  font-size: 24px;
  font-weight: bold;
  color: ${darkTheme.text.primary};
`;

export const TrophyIcon = styled.Text`
  font-size: 24px;
`;

export const LevelSection = styled.View`
  background-color: ${darkTheme.surface};
  border-radius: 16px;
  padding: 10px;
  margin-bottom: 20px;
`;

export const LevelHeader = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 16px;
`;

export const LevelIcon = styled.View`
  width: 48px;
  height: 48px;
  border-radius: 24px;
  background-color: ${darkTheme.primary};
  align-items: center;
  justify-content: center;
  margin-right: 16px;
`;

export const LevelNumber = styled.Text`
  color: white;
  font-size: 20px;
  font-weight: bold;
`;

export const LevelInfo = styled.View`
  flex: 1;
`;

export const LevelTitle = styled.Text`
  font-size: 20px;
  font-weight: bold;
  color: ${darkTheme.text.primary};
  margin-bottom: 2px;
`;

export const LevelSubtitle = styled.Text`
  font-size: 14px;
  color: ${darkTheme.text.secondary};
`;

export const NextLevelProgressWrapper = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

export const NextLevelLabel = styled.Text`
  font-size: 14px;
  color: ${darkTheme.text.secondary};
`;

export const ProgressPercentageText = styled.Text`
  font-size: 14px;
  color: ${darkTheme.text.primary};
`;

export const ProgressContainer = styled.View`
  margin-bottom: 16px;
`;

export const ProgressBar = styled.View`
  height: 6px;
  background-color: ${darkTheme.border};
  border-radius: 3px;
  overflow: hidden;
`;

export const ProgressFill = styled.View<{ width: number }>`
  height: 100%;
  width: ${({ width }) => width}%;
  background-color: ${darkTheme.primary};
`;

export const RemainingPointsBadge = styled.View`
  border-radius: 8px;
  padding: 8px 12px;
  align-self: center;
  justify-content: center;
  align-items: center;
`;

export const RemainingPointsText = styled.Text`
  font-size: 14px;
  color: ${darkTheme.text.primary};
  font-weight: 500;
`;

export const BadgesSection = styled.View`
  margin-bottom: 24px;
`;

export const SectionHeader = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 16px;
`;

export const SectionIcon = styled.Text`
  font-size: 16px;
  margin-right: 8px;
`;

export const SectionTitle = styled.Text`
  font-size: 16px;
  font-weight: 600;
  color: ${darkTheme.text.primary};
  flex: 1;
`;

export const BadgeCount = styled.Text`
  font-size: 14px;
  color: ${darkTheme.text.secondary};
`;

export const BadgesGrid = styled.View`
  flex-direction: row;
  justify-content: space-between;
`;

export const BadgeCard = styled.View`
  background-color: ${darkTheme.surface};
  border-radius: 12px;
  padding: 12px;
  width: 48%;
  align-items: center;
`;

export const BadgeIcon = styled.Text`
  font-size: 24px;
  margin-bottom: 8px;
`;

export const BadgeName = styled.Text`
  font-size: 12px;
  font-weight: 600;
  color: ${darkTheme.text.primary};
  text-align: center;
`;

export const ObjectivesSection = styled.View`
  margin-bottom: 32px;
`;

export const ObjectiveCard = styled.View`
  background-color: ${darkTheme.surface};
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
`;

export const ObjectiveHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`;

export const ObjectiveTitle = styled.Text`
  font-size: 16px;
  font-weight: 600;
  color: ${darkTheme.text.primary};
  flex: 1;
`;

export const ObjectivePoints = styled.Text`
  font-size: 14px;
  font-weight: 600;
  color: ${darkTheme.warning};
`;

export const ObjectiveDescription = styled.Text`
  font-size: 12px;
  color: ${darkTheme.text.secondary};
  margin-bottom: 12px;
`;

export const ObjectiveProgressContainer = styled.View`
  margin-bottom: 8px;
`;

export const ObjectiveProgressBar = styled.View`
  height: 6px;
  background-color: ${darkTheme.border};
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 4px;
`;

export const ObjectiveProgressFill = styled.View<{ width: number }>`
  height: 100%;
  width: ${({ width }) => width}%;
  background-color: ${darkTheme.primary};
`;

export const ObjectiveProgressText = styled.Text`
  font-size: 12px;
  color: ${darkTheme.text.secondary};
  text-align: right;
`;
