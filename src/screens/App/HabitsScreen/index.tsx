import React from 'react';
import { Alert } from 'react-native';
import { AppStackScreenProps } from '../../../navigation/types';
import { getRecommendationsByPortfolio } from '@/components/common/constants/MockPortfolio';
import { usePortfolioContext } from '../../../context/PortfolioContext';
import * as S from './styled';

type Props = AppStackScreenProps<'HabitsScreen'>;

const HabitsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { portfolioType } = route.params;
  const recommendations = getRecommendationsByPortfolio(portfolioType);
  const {
    addToPortfolio,
    hasCombinedPortfolio,
    getPortfolioComposition
  } = usePortfolioContext();

  const composition = getPortfolioComposition();
  const existingPortfolio = composition.find(p => p.type === portfolioType);


  const handleAcceptPortfolio = async (recommendationId: number) => {
    try {
      const selectedRecommendation = recommendations.find(r => r.id === recommendationId);

      if (!selectedRecommendation) {
        Alert.alert('Erro', 'Recomendação não encontrada');
        return;
      }

      if (existingPortfolio) {

        Alert.alert(
          'Portfolio Existente',
          `Você já possui um portfolio ${portfolioType} (${existingPortfolio.weight.toFixed(1)}% da carteira).\n\nDeseja substituir pela nova estratégia?`,
          [
            {
              text: 'Cancelar',
              style: 'cancel'
            },
            {
              text: 'Substituir',
              onPress: () => addPortfolioToMix(selectedRecommendation)
            }
          ]
        );
      } else if (hasCombinedPortfolio) {
        showWeightSelection(selectedRecommendation);
      } else {
        addPortfolioToMix(selectedRecommendation);
      }

    } catch (error) {
      Alert.alert('Erro', 'Não foi possível processar o portfolio. Tente novamente.');
    }
  };

  const showWeightSelection = (selectedRecommendation: any) => {
    const currentPortfolios = composition.length;
    const suggestedWeight = Math.round(100 / (currentPortfolios + 1));

    Alert.alert(
      'Definir Peso do Portfolio',
      `Qual porcentagem da sua carteira este portfolio deve representar?\n\nSugestão: ${suggestedWeight}% (divisão igual)`,
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        },
        {
          text: '20%',
          onPress: () => addPortfolioToMix(selectedRecommendation, 20)
        },
        {
          text: '30%',
          onPress: () => addPortfolioToMix(selectedRecommendation, 30)
        },
        {
          text: `${suggestedWeight}%`,
          onPress: () => addPortfolioToMix(selectedRecommendation, suggestedWeight)
        },
        {
          text: '50%',
          onPress: () => addPortfolioToMix(selectedRecommendation, 50)
        }
      ]
    );
  };

  const addPortfolioToMix = async (selectedRecommendation: any, weight?: number) => {
    try {


      await addToPortfolio(portfolioType, selectedRecommendation, weight);

      const newComposition = getPortfolioComposition();
      const portfolioCount = newComposition.length;
      const isReplacement = existingPortfolio;

      Alert.alert(
        isReplacement ? 'Portfolio Atualizado! 🔄' : 'Portfolio Adicionado! ✅',
        isReplacement
          ? `Portfolio ${portfolioType} foi atualizado com a nova estratégia!\n\nEstratégia: ${selectedRecommendation.title}`
          : `Portfolio ${portfolioType} foi adicionado à sua carteira!\n\nEstratégia: ${selectedRecommendation.title}\nPeso: ${weight || 100}%\n\nTotal de componentes: ${portfolioCount}`,
        [
          {
            text: 'Ver Portfolio',
            onPress: () => {
              navigation.navigate('Main', { screen: 'Portfolio' });
            }
          },
          {
            text: 'Adicionar Outro',
            onPress: () => {
              navigation.navigate('Recommendations');
            }
          },
          {
            text: 'Voltar ao Início',
            onPress: () => {
              navigation.navigate('Main', { screen: 'Home' });
            }
          }
        ]
      );

    } catch (error) {
      Alert.alert('Erro', `Não foi possível adicionar o portfolio: ${error.message}`);
    }
  };

  const getRiskType = (index: number) => {
    return index % 2 === 0 ? 'green' : 'yellow';
  };

  const getRiskLabel = (index: number) => {
    return index % 2 === 0 ? 'Baixo' : 'Médio';
  };

  return (
    <S.Container>
      <S.SafeArea>
        <S.Header>
          <S.BackArrow onPress={() => navigation.goBack()}>
            <S.BackArrowText>‹</S.BackArrowText>
          </S.BackArrow>
          <S.HeaderTitle>Recomendações</S.HeaderTitle>
        </S.Header>

        <S.ScrollContainer showsVerticalScrollIndicator={false}>
          {/* Mostra composição atual se existir */}
          {hasCombinedPortfolio && (
            <S.CompositionCard>
              <S.CompositionTitle>Composição Atual da Carteira</S.CompositionTitle>
              {composition.map((comp, index) => (
                <S.CompositionItem key={index}>
                  <S.CompositionType>{comp.type}</S.CompositionType>
                  <S.CompositionWeight>{comp.weight.toFixed(1)}%</S.CompositionWeight>
                </S.CompositionItem>
              ))}
              {existingPortfolio && (
                <S.ExistingNotice>
                  ⚠️ Você já possui um portfolio {portfolioType}. Selecionar uma nova estratégia irá substituir a atual.
                </S.ExistingNotice>
              )}
            </S.CompositionCard>
          )}

          {recommendations.map((recommendation, index) => {
            const riskType = getRiskType(index);
            const riskLabel = getRiskLabel(index);

            return (
              <S.Card key={recommendation.id}>
                <S.CardHeader>
                  <S.CardTitleGroup>
                    <S.CardTitle>Portfólio {portfolioType}</S.CardTitle>
                    <S.CardSubtitle>
                      <S.Tag type={riskType}>
                        <S.TagText type={riskType}>{riskLabel}</S.TagText>
                      </S.Tag>
                      <S.SubtitleText>Retorno esperado 8-12%</S.SubtitleText>
                    </S.CardSubtitle>
                  </S.CardTitleGroup>
                  <S.Confidence>
                    <S.ConfidenceLabel>Confiança</S.ConfidenceLabel>
                    <S.ConfidenceValue>{recommendation.completion}%</S.ConfidenceValue>
                  </S.Confidence>
                </S.CardHeader>

                <S.AssetAllocation>
                  <S.SectionTitle>Alocação de Ativos</S.SectionTitle>
                  {recommendation.allocation.map((item, allocIndex) => (
                    <S.AllocationItem key={allocIndex}>
                      <S.AllocationLabel>{item.name}</S.AllocationLabel>
                      <S.ProgressBarContainer>
                        <S.ProgressBar width={item.percentage} />
                      </S.ProgressBarContainer>
                      <S.AllocationPercentage>{item.percentage}%</S.AllocationPercentage>
                    </S.AllocationItem>
                  ))}
                </S.AssetAllocation>

                <S.InfoSection>
                  <S.InfoHeader>
                    <S.InfoIcon>ℹ</S.InfoIcon>
                    <S.InfoTitle>Por que recomendamos este portfólio?</S.InfoTitle>
                  </S.InfoHeader>
                  <S.InfoDescription>{recommendation.reason}</S.InfoDescription>
                </S.InfoSection>

                <S.FactorsList>
                  <S.SectionTitle>Fatores considerados:</S.SectionTitle>
                  {recommendation.factors.map((factor, factorIndex) => (
                    <S.FactorItem key={factorIndex}>
                      <S.FactorCheckmark type={riskType}>✓</S.FactorCheckmark>
                      <S.FactorText>{factor}</S.FactorText>
                    </S.FactorItem>
                  ))}
                </S.FactorsList>

                <S.AcceptButton onPress={() => handleAcceptPortfolio(recommendation.id)}>
                  <S.AcceptButtonText>
                    {existingPortfolio
                      ? 'Substituir Portfolio'
                      : hasCombinedPortfolio
                        ? 'Adicionar à Carteira'
                        : 'Aceitar Portfólio'
                    }
                  </S.AcceptButtonText>
                </S.AcceptButton>
              </S.Card>
            );
          })}
        </S.ScrollContainer>
      </S.SafeArea>
    </S.Container>
  );
};

export default HabitsScreen;