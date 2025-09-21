import React, { useState } from 'react';
import { Alert } from 'react-native';
import { useAuthContext } from '../../../context/AuthContext';
import { AppTabScreenProps } from '../../../navigation/types';
import * as S from './styled';

type Props = AppTabScreenProps<'Profile'>;

const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { user, logout } = useAuthContext();
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const handleLogout = () => {
    Alert.alert(
      'Sair',
      'Tem certeza que deseja sair?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sair', style: 'destructive', onPress: logout }
      ]
    );
  };

  return (
    <S.Container>
      <S.SafeArea>
        <S.ScrollContainer showsVerticalScrollIndicator={false}>
          <S.Header>
            <S.Title>Perfil</S.Title>
            <S.SettingsIcon>⚙️</S.SettingsIcon>
          </S.Header>

          {/* User Profile Section */}
          <S.UserSection>
            <S.UserIcon>
              <S.UserNumber>3</S.UserNumber>
            </S.UserIcon>
            <S.UserInfo>
              <S.UserName>João Silva</S.UserName>
              <S.UserEmail>joao@jp.com</S.UserEmail>
            </S.UserInfo>
          </S.UserSection>

          {/* Investment Profile Section */}
          <S.Section>
            <S.SectionTitle>Perfil de investimento</S.SectionTitle>
            <S.ProfileItem>
              <S.ProfileLabel>Perfil de Risco</S.ProfileLabel>
              <S.ProfileValue>
                <S.RiskIndicator />
                <S.ProfileText>Moderado</S.ProfileText>
              </S.ProfileValue>
            </S.ProfileItem>

            <S.ProfileItem>
              <S.ProfileLabel>Experiência</S.ProfileLabel>
              <S.ProfileValue>
                <S.ProfileText>Intermediário</S.ProfileText>
              </S.ProfileValue>
            </S.ProfileItem>

            <S.ProfileItem>
              <S.ProfileLabel>Horizonte Temporal</S.ProfileLabel>
              <S.ProfileValue>
                <S.ProfileText>5-10 anos</S.ProfileText>
              </S.ProfileValue>
            </S.ProfileItem>

            <S.ProfileItem>
              <S.ProfileLabel>Renda Mensal</S.ProfileLabel>
              <S.ProfileValue>
                <S.ProfileText>R$ 8.000</S.ProfileText>
              </S.ProfileValue>
            </S.ProfileItem>

            <S.ProfileItem>
              <S.ProfileLabel>Investimentos Atuais</S.ProfileLabel>
              <S.ProfileValue>
                <S.ProfileText>R$ 50.000</S.ProfileText>
              </S.ProfileValue>
            </S.ProfileItem>
          </S.Section>

          {/* Investment Goals Section 1 */}
          <S.Section>
            <S.SectionHeader>
              <S.SectionTitle>Objetivos de investimentos</S.SectionTitle>
              <S.StatusText type="high">Alta</S.StatusText>
            </S.SectionHeader>

            <S.GoalItem>
              <S.GoalTitle>Aposentadoria</S.GoalTitle>
              <S.GoalSubtitle>Meta: R$ 1.000.000</S.GoalSubtitle>
              <S.GoalSubtitle>Prazo: 30/09/2040</S.GoalSubtitle>
            </S.GoalItem>
          </S.Section>

          {/* Investment Goals Section 2 */}
          <S.Section>
            <S.SectionHeader>
              <S.SectionTitle>Objetivos de investimentos</S.SectionTitle>
              <S.StatusText type="high">Alta</S.StatusText>
            </S.SectionHeader>

            <S.GoalItem>
              <S.GoalTitle>Reserva de Emergência</S.GoalTitle>
              <S.GoalSubtitle>Meta: R$ 48.000</S.GoalSubtitle>
              <S.GoalSubtitle>Prazo: 30/12/2025</S.GoalSubtitle>
            </S.GoalItem>
          </S.Section>

          {/* Settings Section */}
          <S.Section>
            <S.SectionTitle>Configurações</S.SectionTitle>

            <S.SettingItem>
              <S.SettingContent>
                <S.SettingIcon>🌙</S.SettingIcon>
                <S.SettingText>Modo Escuro</S.SettingText>
              </S.SettingContent>
              <S.Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: '#333', true: '#00D4AA' }}
                thumbColor={darkMode ? '#fff' : '#f4f3f4'}
              />
            </S.SettingItem>

            <S.SettingItem>
              <S.SettingContent>
                <S.SettingIcon>🔔</S.SettingIcon>
                <S.SettingText>Notificações</S.SettingText>
              </S.SettingContent>
              <S.Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: '#333', true: '#00D4AA' }}
                thumbColor={notifications ? '#fff' : '#f4f3f4'}
              />
            </S.SettingItem>
          </S.Section>

          {/* Logout Button */}
          <S.LogoutButton onPress={handleLogout}>
            <S.LogoutText>Sair da conta</S.LogoutText>
          </S.LogoutButton>
        </S.ScrollContainer>
      </S.SafeArea>
    </S.Container>
  );
};

export default ProfileScreen;