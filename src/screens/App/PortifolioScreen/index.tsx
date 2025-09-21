import React from 'react';
import { AppTabScreenProps } from '../../../navigation/types';
import { usePortfolioContext } from '../../../context/PortfolioContext';
import DonutChart from '@/components/DonutChart';
import * as S from './styled';

type Props = AppTabScreenProps<'Portfolio'>;

const PortfolioScreen: React.FC<Props> = ({ navigation }) => {
  const {
    combinedPortfolio,
    hasCombinedPortfolio,
    getPortfolioComposition
  } = usePortfolioContext();

  const composition = getPortfolioComposition();


  if (!hasCombinedPortfolio || !combinedPortfolio) {
    return (
      <S.Container>
        <S.SafeArea>
          <S.ScrollContainer>
            <S.Header>
              <S.Title>Nenhum Portfolio Ativo</S.Title>
            </S.Header>

            <S.EmptyState>
              <S.EmptyIcon>📊</S.EmptyIcon>
              <S.EmptyTitle>Crie seu primeiro portfolio</S.EmptyTitle>
              <S.EmptyDescription>
                Você ainda não possui um portfolio ativo. Crie um baseado no seu perfil.
              </S.EmptyDescription>

              <S.CreateButton onPress={() => navigation.navigate('Recommendations')}>
                <S.CreateButtonText>Criar Portfolio</S.CreateButtonText>
              </S.CreateButton>
            </S.EmptyState>
          </S.ScrollContainer>
        </S.SafeArea>
      </S.Container>
    );
  }

  const portfolioData = combinedPortfolio.combinedAllocation.map((item, index) => ({
    id: index + 1,
    name: item.name,
    shortName: item.name.length > 12 ? item.name.substring(0, 12) + '...' : item.name,
    category: getCategoryByColor(item.color),
    percentage: item.percentage,
    value: calculateValue(item.percentage, combinedPortfolio.totalValue),
    color: item.color,
    return: '+4.80%'
  }));

  function getCategoryByColor(color: string): string {
    const colorMap: { [key: string]: string } = {
      '#22C55E': 'Renda Fixa',
      '#F97316': 'Ações',
      '#1E40AF': 'FII',
      '#3B82F6': 'ETF',
      '#9B59B6': 'Multimercado',
      '#E74C3C': 'Internacional',
      '#2ECC71': 'Fundos',
      '#8B5CF6': 'Alternativos',
      '#F59E0B': 'Commodities',
      '#10B981': 'ESG',
      '#EF4444': 'Alto Risco'
    };
    return colorMap[color] || 'Outros';
  }

  function calculateValue(percentage: number, totalValue: number): string {
    const value = (totalValue * percentage) / 100;
    return `R$ ${value.toLocaleString('pt-BR')}`;
  }

  const totalValue = combinedPortfolio.totalValue || 52500;
  const totalReturn = Math.round(totalValue * 0.04);
  const returnPercentage = 4.02;
  const currentYear = new Date().getFullYear();

  const categoryGroups = portfolioData.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = { color: item.color, percentage: 0 };
    }
    acc[item.category].percentage += item.percentage;
    return acc;
  }, {} as { [key: string]: { color: string; percentage: number } });

  const getPortfolioTitle = () => {
    if (composition.length === 1) {
      return `Portfólio ${composition[0].type}`;
    }
    return `Portfolio Diversificado (${composition.length} estratégias)`;
  };

  const mainStrategy = composition.reduce((prev, current) =>
    prev.weight > current.weight ? prev : current
  );

  return (
    <S.Container>
      <S.SafeArea>
        <S.ScrollContainer showsVerticalScrollIndicator={false}>
          <S.Header>
            <S.Title>{getPortfolioTitle()}</S.Title>
            <S.MenuButton>
              <S.MenuIcon>⋯</S.MenuIcon>
            </S.MenuButton>
          </S.Header>

          <S.StrategyBadge>
            <S.StrategyTitle>
              {composition.length === 1 ? 'Estratégia Única' : 'Mix Diversificado'}
            </S.StrategyTitle>
            <S.StrategyName>
              {composition.length === 1
                ? mainStrategy.title
                : `${composition.length} estratégias combinadas`
              }
            </S.StrategyName>
            <S.StrategyDate>
              Atualizado em {new Date(combinedPortfolio.lastUpdated).toLocaleDateString('pt-BR')}
            </S.StrategyDate>
          </S.StrategyBadge>

          {composition.length > 1 && (
            <S.CompositionSection>
              <S.CompositionTitle>Composição da Carteira</S.CompositionTitle>
              {composition.map((comp, index) => (
                <S.CompositionItem key={index}>
                  <S.CompositionType>{comp.type}</S.CompositionType>
                  <S.CompositionWeight>{comp.weight.toFixed(1)}%</S.CompositionWeight>
                </S.CompositionItem>
              ))}
            </S.CompositionSection>
          )}

          <S.ChartSection>
            <S.ChartContainer>
              <DonutChart
                data={portfolioData}
                year={currentYear}
                title={composition.length === 1 ? mainStrategy.title : 'Portfolio Combinado'}
              />

              <S.CategoryLegend>
                {Object.entries(categoryGroups).map(([category, data]) => (
                  <S.CategoryItem key={category}>
                    <S.CategoryDot color={data.color} />
                    <S.CategoryText>{category}</S.CategoryText>
                    <S.CategoryPercentage>{data.percentage.toFixed(1)}%</S.CategoryPercentage>
                  </S.CategoryItem>
                ))}
              </S.CategoryLegend>
            </S.ChartContainer>
          </S.ChartSection>

          <S.TotalValueSection>
            <S.TotalValueCard>
              <S.TotalValueLabel>Valor Total</S.TotalValueLabel>
              <S.TotalValueAmount>R$ {totalValue.toLocaleString('pt-BR')}</S.TotalValueAmount>
              <S.TotalReturnContainer>
                <S.TotalReturn positive={returnPercentage > 0}>
                  {returnPercentage > 0 ? '+' : ''}{returnPercentage.toFixed(2)}%
                </S.TotalReturn>
                <S.TotalReturnValue>
                  R$ {totalReturn.toLocaleString('pt-BR')}
                </S.TotalReturnValue>
              </S.TotalReturnContainer>
            </S.TotalValueCard>
          </S.TotalValueSection>

          <S.AssetsSection>
            <S.AssetsSectionHeader>
              <S.AssetsTitle>Ativos ({portfolioData.length})</S.AssetsTitle>
              <S.FilterButton>
                <S.FilterText>Todos</S.FilterText>
                <S.FilterIcon>▼</S.FilterIcon>
              </S.FilterButton>
            </S.AssetsSectionHeader>

            {portfolioData.map((asset) => (
              <S.AssetCard key={asset.id}>
                <S.AssetLeft>
                  <S.AssetColor color={asset.color} />
                  <S.AssetInfo>
                    <S.AssetName>{asset.name}</S.AssetName>
                    <S.AssetCategory>{asset.category}</S.AssetCategory>
                  </S.AssetInfo>
                </S.AssetLeft>

                <S.AssetRight>
                  <S.AssetValue>{asset.value}</S.AssetValue>
                  <S.AssetPercentage positive={true}>
                    {asset.percentage.toFixed(1)}%
                  </S.AssetPercentage>
                </S.AssetRight>
              </S.AssetCard>
            ))}
          </S.AssetsSection>

          <S.StrategyInfoSection>
            <S.StrategyInfoTitle>
              {composition.length === 1 ? 'Sobre esta Estratégia' : 'Estratégias Utilizadas'}
            </S.StrategyInfoTitle>

            {composition.length === 1 ? (
              <>
                <S.StrategyInfoText>
                  {combinedPortfolio.portfolios[0].recommendation.reason}
                </S.StrategyInfoText>

                <S.FactorsList>
                  <S.FactorsTitle>Fatores Considerados:</S.FactorsTitle>
                  {combinedPortfolio.portfolios[0].recommendation.factors.map((factor, index) => (
                    <S.FactorItem key={index}>
                      <S.FactorDot>•</S.FactorDot>
                      <S.FactorText>{factor}</S.FactorText>
                    </S.FactorItem>
                  ))}
                </S.FactorsList>
              </>
            ) : (
              <>
                <S.StrategyInfoText>
                  Seu portfolio combina {composition.length} estratégias diferentes para maximizar diversificação e otimizar retornos.
                </S.StrategyInfoText>

                {combinedPortfolio.portfolios.map((portfolio, index) => (
                  <S.StrategyComponent key={index}>
                    <S.ComponentHeader>
                      <S.ComponentType>{portfolio.type}</S.ComponentType>
                      <S.ComponentWeight>{composition[index].weight.toFixed(1)}%</S.ComponentWeight>
                    </S.ComponentHeader>
                    <S.ComponentTitle>{portfolio.recommendation.title}</S.ComponentTitle>
                  </S.StrategyComponent>
                ))}
              </>
            )}
          </S.StrategyInfoSection>

          <S.AddStrategyButton onPress={() => navigation.navigate('Recommendations')}>
            <S.AddStrategyIcon>+</S.AddStrategyIcon>
            <S.AddStrategyText>Adicionar Nova Estratégia</S.AddStrategyText>
          </S.AddStrategyButton>
        </S.ScrollContainer>
      </S.SafeArea>
    </S.Container>
  );
};

export default PortfolioScreen;