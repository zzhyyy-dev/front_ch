import styled from 'styled-components/native';
import { Theme } from '@/components/common/constants/theme';


const darkTheme = {
  background: '#1A1A1A',
  surface: '#2C2C2C',
  text: {
    primary: '#FFFFFF',
    secondary: '#A0A0A0',
    light: '#707070'
  },
  primary: '#3A8DFF',
  border: '#404040'
};

export const Container = styled.View`
  flex: 1;
  background-color: ${darkTheme.background};
  padding: 0px 24px;
`;

export const SafeArea = styled.SafeAreaView`
  flex: 1;
`;

export const Content = styled.View`
  flex: 1;
  justify-content: center;
  padding-bottom: 60px;
`;

export const Header = styled.View`
  margin-bottom: 48px;
`;

export const Title = styled.Text`
  font-size: 32px;
  font-weight: bold;
  color: ${darkTheme.text.primary};
  margin-bottom: 8px;
`;

export const Subtitle = styled.Text`
  font-size: 16px;
  color: ${darkTheme.text.secondary};
  line-height: 24px;
`;

export const Form = styled.View`
  margin-bottom: 32px;
`;

export const InputContainer = styled.View`
  margin-bottom: 24px;
`;

export const InputWrapper = styled.View<{ isFocused: boolean; hasError: boolean }>`
  background-color: ${darkTheme.surface};
  border-radius: 8px;
  border-width: 1px;
  border-color: ${({ isFocused, hasError }) => {
    if (hasError) return '#FF6B6B';
    if (isFocused) return darkTheme.primary;
    return 'transparent';
  }};
  flex-direction: row;
  align-items: center;
  padding: 16px 20px;
`;

export const StyledTextInput = styled.TextInput`
  flex: 1;
  font-size: 16px;
  color: ${darkTheme.text.primary};
  font-family: System;
`;

export const EyeButton = styled.TouchableOpacity`
  padding: 4px;
  margin-left: 12px;
`;

export const EyeIcon = styled.Text`
  font-size: 20px;
  color: ${darkTheme.text.secondary};
`;

export const ForgotPasswordContainer = styled.View`
  align-items: flex-end;
  margin-bottom: 32px;
`;

export const ForgotPasswordText = styled.Text`
  font-size: 14px;
  color: ${darkTheme.text.secondary};
`;

export const LoginButton = styled.TouchableOpacity<{ disabled: boolean }>`
  background-color: ${({ disabled }) => disabled ? '#404040' : darkTheme.primary};
  border-radius: 8px;
  padding: 16px 24px;
  align-items: center;
  justify-content: center;
  margin-bottom: 32px;
  opacity: ${({ disabled }) => disabled ? 0.6 : 1};
`;

export const LoginButtonText = styled.Text`
  color: ${darkTheme.text.primary};
  font-size: 16px;
  font-weight: 600;
`;

export const Footer = styled.View`
  align-items: center;
`;

export const SignupContainer = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const SignupText = styled.Text`
  font-size: 14px;
  color: ${darkTheme.text.secondary};
`;

export const SignupLink = styled.Text`
  font-size: 14px;
  color: ${darkTheme.primary};
  font-weight: 600;
  margin-left: 4px;
`;

export const LoadingContainer = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
`;

export const LoadingText = styled.Text`
  color: ${darkTheme.text.primary};
  font-size: 16px;
  font-weight: 600;
  margin-left: 8px;
`;

export const ErrorContainer = styled.View`
  background-color: rgba(255, 107, 107, 0.1);
  border: 1px solid #FF6B6B;
  border-radius: 8px;
  padding: 12px 16px;
  margin-bottom: 24px;
`;

export const ErrorText = styled.Text`
  color: #FF6B6B;
  font-size: 14px;
  text-align: center;
`;