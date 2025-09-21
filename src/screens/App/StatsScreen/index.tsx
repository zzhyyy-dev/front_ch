import React from 'react';
import { AppTabScreenProps } from '../../../navigation/types';
import * as S from './styled';

type Props = AppTabScreenProps<'Stats'>;

const StatsScreen: React.FC<Props> = ({ navigation }) => {
  const currentLevel = 3;
  const totalPoints = 2850;
  const pointsToNextLevel = 1150;
  const progressPercentage = 75;

  const badges = [
    {
      id: 1,
      name: 'Primeira Investimento',
      icon: '🏆',
    },
    {
      id: 2,
      name: 'Diversificador',
      icon: '🎯',
    },
  ];

  const objectives = [
    {
      id: 1,
      title: 'Meta de Reserva',
      description: 'Construir sua reserva de emergência',
      points: 1500,
      progress: 55,
      progressText: '55/100'
    },
    {
      id: 2,
      title: 'Investidor Ativo',
      description: 'Realizar 10 investimentos distintos',
      points: 2200,
      progress: 80,
      progressText: '8/12'
    }
  ];

  return (
    <S.Container>
      <S.SafeArea>
        <S.ScrollContainer showsVerticalScrollIndicator={false}>
          <S.Header>
            <S.Title>Conquistas</S.Title>
            <S.TrophyIcon>🏆</S.TrophyIcon>
          </S.Header>

          <S.LevelSection>
            <S.LevelHeader>
              <S.LevelIcon>
                <S.LevelNumber>{currentLevel}</S.LevelNumber>
              </S.LevelIcon>
              <S.LevelInfo>
                <S.LevelTitle>Nível {currentLevel}</S.LevelTitle>
                <S.LevelSubtitle>{totalPoints} pontos totais</S.LevelSubtitle>
              </S.LevelInfo>
            </S.LevelHeader>

            {/* Nova estrutura para a barra de progresso */}
            <S.NextLevelProgressWrapper>
              <S.NextLevelLabel>Próximo nível em :</S.NextLevelLabel>
              <S.ProgressPercentageText>{progressPercentage}%</S.ProgressPercentageText>
            </S.NextLevelProgressWrapper>

            <S.ProgressContainer>
              <S.ProgressBar>
                <S.ProgressFill width={progressPercentage} />
              </S.ProgressBar>
            </S.ProgressContainer>

            {/* Nova seção para os pontos restantes */}
            <S.RemainingPointsBadge>
              <S.RemainingPointsText>
                {pointsToNextLevel} pontos restantes
              </S.RemainingPointsText>
            </S.RemainingPointsBadge>
          </S.LevelSection>

          <S.BadgesSection>
            <S.SectionHeader>
              <S.SectionIcon>⭐</S.SectionIcon>
              <S.SectionTitle>Badges Conquistados</S.SectionTitle>
              <S.BadgeCount>(2)</S.BadgeCount>
            </S.SectionHeader>

            <S.BadgesGrid>
              {badges.map((badge) => (
                <S.BadgeCard key={badge.id}>
                  <S.BadgeIcon>{badge.icon}</S.BadgeIcon>
                  <S.BadgeName>{badge.name}</S.BadgeName>
                </S.BadgeCard>
              ))}
            </S.BadgesGrid>
          </S.BadgesSection>

          <S.ObjectivesSection>
            <S.SectionHeader>
              <S.SectionIcon>🎯</S.SectionIcon>
              <S.SectionTitle>Objetivos em Progresso</S.SectionTitle>
            </S.SectionHeader>

            {objectives.map((objective) => (
              <S.ObjectiveCard key={objective.id}>
                <S.ObjectiveHeader>
                  <S.ObjectiveTitle>{objective.title}</S.ObjectiveTitle>
                  <S.ObjectivePoints>+{objective.points} pontos</S.ObjectivePoints>
                </S.ObjectiveHeader>

                <S.ObjectiveDescription>{objective.description}</S.ObjectiveDescription>

                <S.ObjectiveProgressContainer>
                  <S.ObjectiveProgressBar>
                    <S.ObjectiveProgressFill width={objective.progress} />
                  </S.ObjectiveProgressBar>
                  <S.ObjectiveProgressText>{objective.progressText}</S.ObjectiveProgressText>
                </S.ObjectiveProgressContainer>
              </S.ObjectiveCard>
            ))}
          </S.ObjectivesSection>
        </S.ScrollContainer>
      </S.SafeArea>
    </S.Container>
  );
};

export default StatsScreen;