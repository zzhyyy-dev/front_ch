import React from 'react';
import { useHabitsContext } from '../../../context/HabitsContext';
import { useAuthContext } from '../../../context/AuthContext';
import { usePortfolioContext } from '../../../context/PortfolioContext';
import { AppTabScreenProps } from '../../../navigation/types';
import { MOCK_STATS } from '@/components/common/constants/mockData';
import * as S from './styled';

type Props = AppTabScreenProps<'Home'>;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useAuthContext();
  const { habits, toggleHabitCompletion } = useHabitsContext();
  const {
    hasCombinedPortfolio,
    combinedPortfolio,
    getPortfolioComposition,
    isLoading
  } = usePortfolioContext();

  const firstName = user?.name ? user.name.split(' ')[0] : 'Gustavo';
  const completedToday = habits.filter(h => h.completed).length;
  const composition = getPortfolioComposition();


  const handleViewPortfolio = () => {

    if (hasCombinedPortfolio) {
      navigation.navigate('Portfolio');
    } else {
      navigation.navigate('Recommendations');
    }
  };

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'Recommendations':
        navigation.navigate('Recommendations');
        break;
      case 'conquistas':
        navigation.navigate('Stats');
        break;
      default:
        console.log('Ação não implementada');
    }
  };

  const currentLevel = 3;
  const currentPoints = 2850;
  const pointsToNextLevel = 1150;
  const totalPointsForNextLevel = currentPoints + pointsToNextLevel;
  const levelProgress = (currentPoints / totalPointsForNextLevel) * 100;

  const getPortfolioButtonText = () => {
    if (isLoading) return 'Carregando...';
    return hasCombinedPortfolio ? 'Ver Portfolio' : 'Criar Portfolio';
  };

  const getBalanceValues = () => {
    if (hasCombinedPortfolio && combinedPortfolio) {
      const totalValue = combinedPortfolio.totalValue || 52500;
      return {
        total: `R$ ${totalValue.toLocaleString('pt-BR')}`,
        today: '+R$ 0,00',
        month: '+2,18%',
        year: '+18,5%'
      };
    }

    return {
      total: 'R$ 0,00',
      today: 'R$ 0,00',
      month: '0,00%',
      year: '0,00%'
    };
  };

  const balanceValues = getBalanceValues();

  const getMainPortfolio = () => {
    if (!composition.length) return null;
    return composition.reduce((prev, current) =>
      prev.weight > current.weight ? prev : current
    );
  };

  const mainPortfolio = getMainPortfolio();

  return (
    <S.Container>
      <S.SafeArea>
        <S.ScrollContainer showsVerticalScrollIndicator={false}>
          <S.Header>
            <S.GreetingContainer>
              <S.GreetingWrapper>
                <S.Greeting>Olá</S.Greeting>
                <S.UserName>{firstName}</S.UserName>
              </S.GreetingWrapper>
              <S.LevelBadge>
                <S.LevelText>Nível {currentLevel}</S.LevelText>
              </S.LevelBadge>
            </S.GreetingContainer>
          </S.Header>

          <S.BalanceCard>
            <S.BalanceLabel>Saldo Total</S.BalanceLabel>
            <S.BalanceValue>{balanceValues.total}</S.BalanceValue>

            <S.PerformanceContainer>
              <S.PerformanceItem>
                <S.PerformanceLabel>Hoje</S.PerformanceLabel>
                <S.PerformanceValue positive={hasCombinedPortfolio}>
                  {balanceValues.today}
                </S.PerformanceValue>
              </S.PerformanceItem>
              <S.PerformanceItem>
                <S.PerformanceLabel>Mês</S.PerformanceLabel>
                <S.PerformanceValue positive={hasCombinedPortfolio}>
                  {balanceValues.month}
                </S.PerformanceValue>
              </S.PerformanceItem>
              <S.PerformanceItem>
                <S.PerformanceLabel>Ano</S.PerformanceLabel>
                <S.PerformanceValue positive={hasCombinedPortfolio}>
                  {balanceValues.year}
                </S.PerformanceValue>
              </S.PerformanceItem>
            </S.PerformanceContainer>

            <S.ViewPortfolioButton onPress={handleViewPortfolio} disabled={isLoading}>
              <S.ViewPortfolioText>{getPortfolioButtonText()}</S.ViewPortfolioText>
            </S.ViewPortfolioButton>
          </S.BalanceCard>

          {/* Mostrar informação sobre o portfolio combinado */}
          {hasCombinedPortfolio && combinedPortfolio && (
            <S.QuickActionsContainer>
              <S.SectionTitle>
                Portfolio Ativo ({composition.length} componente{composition.length > 1 ? 's' : ''})
              </S.SectionTitle>

              {/* Card do portfolio principal */}
              {mainPortfolio && (
                <S.QuickActionCard onPress={handleViewPortfolio}>
                  <S.QuickActionContent>
                    <S.QuickActionHeader>
                      <S.QuickActionIcon>📊</S.QuickActionIcon>
                      <S.QuickActionTitle>
                        {mainPortfolio.type} ({mainPortfolio.weight.toFixed(1)}%)
                      </S.QuickActionTitle>
                    </S.QuickActionHeader>
                    <S.QuickActionSubtitle>
                      {composition.length > 1
                        ? `Mix diversificado com ${composition.length} estratégias`
                        : mainPortfolio.title
                      }
                    </S.QuickActionSubtitle>
                  </S.QuickActionContent>
                  <S.ChevronIcon>›</S.ChevronIcon>
                </S.QuickActionCard>
              )}


            </S.QuickActionsContainer>
          )}

          <S.QuickActionsContainer>
            <S.SectionTitle>Ações Rápidas</S.SectionTitle>

            <S.QuickActionCard onPress={() => handleQuickAction('Recommendations')}>
              <S.QuickActionContent>
                <S.QuickActionHeader>
                  <S.QuickActionIcon>💡</S.QuickActionIcon>
                  <S.QuickActionTitle>
                    {hasCombinedPortfolio ? 'Adicionar Estratégia' : 'Criar Portfolio'}
                  </S.QuickActionTitle>
                </S.QuickActionHeader>
                <S.QuickActionSubtitle>
                  {hasCombinedPortfolio
                    ? 'Diversifique com novas estratégias'
                    : 'Comece criando seu primeiro portfolio'
                  }
                </S.QuickActionSubtitle>
              </S.QuickActionContent>
              <S.ChevronIcon>›</S.ChevronIcon>
            </S.QuickActionCard>

            <S.QuickActionCard onPress={() => handleQuickAction('conquistas')}>
              <S.QuickActionContent>
                <S.QuickActionHeader>
                  <S.QuickActionIcon>🏆</S.QuickActionIcon>
                  <S.QuickActionTitle>Conquistas</S.QuickActionTitle>
                </S.QuickActionHeader>
                <S.QuickActionSubtitle>Veja seus códigos e progresso</S.QuickActionSubtitle>
              </S.QuickActionContent>
              <S.ChevronIcon>›</S.ChevronIcon>
            </S.QuickActionCard>
          </S.QuickActionsContainer>

          <S.LevelContainer>
            <S.LevelHeader>
              <S.LevelTitle>Nível {currentLevel}</S.LevelTitle>
              <S.LevelPoints>{currentPoints} pontos</S.LevelPoints>
            </S.LevelHeader>
            <S.LevelProgressBar>
              <S.LevelProgressFill progress={levelProgress} />
            </S.LevelProgressBar>
            <S.LevelNextText>{pointsToNextLevel} pontos para o próximo nível</S.LevelNextText>
          </S.LevelContainer>
        </S.ScrollContainer>
      </S.SafeArea>
    </S.Container>
  );
};

export default HomeScreen;