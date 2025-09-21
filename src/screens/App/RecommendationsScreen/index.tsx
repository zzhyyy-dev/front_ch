import React from 'react';
import { AppStackScreenProps } from '../../../navigation/types';
import * as S from './styled';

type Props = AppStackScreenProps<'Recommendations'>;

const RecommendationsScreen: React.FC<Props> = ({ navigation }) => {
  const recommendations = [
    {
      id: 1,
      type: 'Portfólio Conservador',
      portfolioType: 'Conservador' as const,
      risk: 'baixo',
      expectedReturn: '8-12%',
    },
    {
      id: 2,
      type: 'Portfólio Balanceado',
      portfolioType: 'Balanceado' as const,
      risk: 'médio',
      expectedReturn: '10-15%',
    },
    {
      id: 3,
      type: 'Portfólio Crescimento',
      portfolioType: 'Crescimento' as const,
      risk: 'médio-alto',
      expectedReturn: '12-18%',
    },
    {
      id: 4,
      type: 'Portfólio Agressivo',
      portfolioType: 'Agressivo' as const,
      risk: 'alto',
      expectedReturn: '15-25%',
    },
  ];

  const handleSelectRecommendation = (recommendation: any) => {

    navigation.navigate('HabitsScreen', {
      portfolioType: recommendation.portfolioType
    });
  };

  return (
    <S.Container>
      <S.SafeArea>
        <S.Header>
          <S.BackButton onPress={() => navigation.goBack()}>
            <S.BackIcon>‹</S.BackIcon>
          </S.BackButton>
          <S.HeaderTitle>Meus Portfólios</S.HeaderTitle>
          <S.HeaderSpacer />
        </S.Header>

        <S.ScrollContainer showsVerticalScrollIndicator={false}>
          <S.RecommendationsSection>
            {recommendations.map((recommendation) => (
              <S.RecommendationCard key={recommendation.id}>
                <S.CardType>{recommendation.type}</S.CardType>
                <S.CardRisk>Risco: {recommendation.risk}</S.CardRisk>
                <S.CardReturn>Retorno esperado: {recommendation.expectedReturn}</S.CardReturn>

                <S.SelectButton
                  onPress={() => handleSelectRecommendation(recommendation)}
                >
                  <S.SelectButtonText>Aceitar e ver portfólio</S.SelectButtonText>
                </S.SelectButton>
              </S.RecommendationCard>
            ))}
          </S.RecommendationsSection>
        </S.ScrollContainer>
      </S.SafeArea>
    </S.Container>
  );
};

export default RecommendationsScreen;