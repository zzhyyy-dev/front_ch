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
  danger: '#FF6B6B',
  border: '#333333'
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
  padding: 0 16px;
`;

export const Header = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0 24px 0;
`;

export const Title = styled.Text`
  font-size: 24px;
  font-weight: bold;
  color: ${darkTheme.text.primary};
`;

export const SettingsIcon = styled.Text`
  font-size: 24px;
`;

export const UserSection = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 32px;
`;

export const UserIcon = styled.View`
  width: 50px;
  height: 50px;
  border-radius: 25px;
  background-color: ${darkTheme.primary};
  align-items: center;
  justify-content: center;
  margin-right: 16px;
`;

export const UserNumber = styled.Text`
  color: white;
  font-size: 20px;
  font-weight: bold;
`;

export const UserInfo = styled.View`
  flex: 1;
`;

export const UserName = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: ${darkTheme.text.primary};
  margin-bottom: 4px;
`;

export const UserEmail = styled.Text`
  font-size: 14px;
  color: ${darkTheme.text.secondary};
`;

export const Section = styled.View`
  margin-bottom: 24px;
  background-color: ${darkTheme.surface};
  padding: 12px;
  border-radius: 16px;
`;

export const SectionTitle = styled.Text`
  font-size: 16px;
  font-weight: 600;
  color: ${darkTheme.text.primary};
  margin-bottom: 16px;
`;

export const SectionHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const StatusText = styled.Text<{ type: 'high' | 'medium' | 'low' }>`
  font-size: 14px;
  font-weight: 600;
  color: ${({ type }) =>
    type === 'high' ? darkTheme.danger :
      type === 'medium' ? darkTheme.warning :
        darkTheme.success
  };
`;

export const ProfileItem = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

export const ProfileLabel = styled.Text`
  font-size: 14px;
  color: ${darkTheme.text.secondary};
  flex: 1;
`;

export const ProfileValue = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const ProfileText = styled.Text`
  font-size: 14px;
  color: ${darkTheme.text.primary};
  text-align: right;
`;

export const RiskIndicator = styled.View`
  width: 8px;
  height: 8px;
  border-radius: 4px;
  background-color: ${darkTheme.warning};
  margin-right: 8px;
`;

export const GoalItem = styled.View`
  background-color: ${darkTheme.surface};
  border-radius: 12px;
  padding: 14px;
`;

export const GoalTitle = styled.Text`
  font-size: 16px;
  font-weight: 600;
  color: ${darkTheme.text.primary};
  margin-bottom: 4px;
`;

export const GoalSubtitle = styled.Text`
  font-size: 12px;
  color: ${darkTheme.text.secondary};
  margin-bottom: 2px;
`;

export const SettingItem = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

export const SettingContent = styled.View`
  flex-direction: row;
  align-items: center;
  flex: 1;
`;

export const SettingIcon = styled.Text`
  font-size: 16px;
  margin-right: 12px;
`;

export const SettingText = styled.Text`
  font-size: 16px;
  color: ${darkTheme.text.primary};
  flex: 1;
`;

export const Switch = styled.Switch``;

export const LogoutButton = styled.TouchableOpacity`
  background-color: transparent;
  border: 1px solid ${darkTheme.danger};
  border-radius: 8px;
  padding: 16px 24px;
  align-items: center;
  margin: 32px 0;
`;

export const LogoutText = styled.Text`
  color: ${darkTheme.danger};
  font-size: 16px;
  font-weight: 600;
`;