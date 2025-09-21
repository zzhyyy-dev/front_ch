export interface PortfolioRecommendation {
  id: number;
  title: string;
  tags: string[];
  completion: number;
  allocation: {
    name: string;
    percentage: number;
    color: string;
  }[];
  reason: string;
  factors: string[];
  hasTimeLimit: boolean;
  timeLimit?: string;
}

export type PortfolioType = 'Conservador' | 'Balanceado' | 'Crescimento' | 'Agressivo';

export const MockPortfolio = {
  Conservador: [
    {
      id: 1,
      title: 'Estratégia de Renda Fixa Premium',
      tags: ['Baixo Risco', 'Estabilidade', 'Liquidez'],
      completion: 92,
      allocation: [
        { name: 'Tesouro Selic', percentage: 50, color: '#22C55E' },
        { name: 'CDB 100% CDI', percentage: 30, color: '#3A8DFF' },
        { name: 'LCI/LCA', percentage: 20, color: '#F39C12' }
      ],
      reason: 'Ideal para preservação de capital com máxima segurança. Esta estratégia garante liquidez diária e proteção contra volatilidade, perfeita para reserva de emergência e objetivos de curto prazo.',
      factors: [
        'Perfil de risco conservador identificado',
        'Prioridade na preservação de capital',
        'Necessidade de liquidez imediata',
        'Proteção contra volatilidade do mercado'
      ],
      hasTimeLimit: false
    },
    {
      id: 2,
      title: 'Proteção Inflacionária Segura',
      tags: ['Proteção IPCA', 'Baixo Risco', 'Longo Prazo'],
      completion: 88,
      allocation: [
        { name: 'Tesouro IPCA+', percentage: 60, color: '#9B59B6' },
        { name: 'Fundos DI', percentage: 25, color: '#E74C3C' },
        { name: 'CDB Pós-fixado', percentage: 15, color: '#2ECC71' }
      ],
      reason: 'Combinação perfeita para quem busca proteção contra inflação mantendo baixo risco. Ideal para objetivos de médio e longo prazo com rentabilidade real positiva.',
      factors: [
        'Necessidade de proteção inflacionária',
        'Horizonte de investimento de médio prazo',
        'Aversão total à volatilidade',
        'Busca por rentabilidade real'
      ],
      hasTimeLimit: true,
      timeLimit: '7 dias'
    },
    {
      id: 3,
      title: 'Diversificação Ultra Segura',
      tags: ['Diversificado', 'Garantido', 'Estável'],
      completion: 85,
      allocation: [
        { name: 'Tesouro Prefixado', percentage: 35, color: '#8B5CF6' },
        { name: 'Poupança Plus', percentage: 30, color: '#F59E0B' },
        { name: 'Fundos Conservadores', percentage: 35, color: '#10B981' }
      ],
      reason: 'Estratégia ultra conservadora com diversificação entre diferentes produtos de baixo risco. Oferece estabilidade máxima com pequenos ganhos consistentes.',
      factors: [
        'Primeira experiência em investimentos',
        'Capital não pode ter perdas',
        'Preferência por produtos conhecidos',
        'Necessidade de tranquilidade'
      ],
      hasTimeLimit: false
    },
    {
      id: 4,
      title: 'Reserva de Emergência Otimizada',
      tags: ['Emergência', 'Liquidez D+0', 'Segurança'],
      completion: 95,
      allocation: [
        { name: 'Conta Remunerada', percentage: 40, color: '#EF4444' },
        { name: 'Tesouro Selic', percentage: 40, color: '#22C55E' },
        { name: 'CDB Liquidez Diária', percentage: 20, color: '#3B82F6' }
      ],
      reason: 'Estrutura ideal para reserva de emergência com liquidez imediata e rentabilidade superior à poupança. Garante acesso instantâneo aos recursos quando necessário.',
      factors: [
        'Necessidade de reserva de emergência',
        'Liquidez imediata obrigatória',
        'Segurança total do capital',
        'Rentabilidade superior à poupança'
      ],
      hasTimeLimit: true,
      timeLimit: '5 dias'
    }
  ],

  Balanceado: [
    {
      id: 1,
      title: 'Mix Equilibrado Clássico',
      tags: ['Risco Médio', 'Diversificação', 'Crescimento'],
      completion: 87,
      allocation: [
        { name: 'Renda Fixa', percentage: 60, color: '#22C55E' },
        { name: 'Ações Brasileiras', percentage: 25, color: '#F97316' },
        { name: 'FIIs', percentage: 15, color: '#1E40AF' }
      ],
      reason: 'Portfólio equilibrado que combina a segurança da renda fixa com o potencial de crescimento das ações. Ideal para quem busca crescimento patrimonial com risco controlado.',
      factors: [
        'Perfil de risco moderado',
        'Busca por crescimento com segurança',
        'Horizonte de investimento de longo prazo',
        'Interesse em diversificação de ativos'
      ],
      hasTimeLimit: false
    },
    {
      id: 2,
      title: 'Crescimento Internacional',
      tags: ['Global', 'ETFs', 'Diversificação'],
      completion: 82,
      allocation: [
        { name: 'Tesouro IPCA+', percentage: 45, color: '#3498DB' },
        { name: 'ETFs Internacionais', percentage: 35, color: '#E67E22' },
        { name: 'Ações Nacionais', percentage: 20, color: '#95A5A6' }
      ],
      reason: 'Estratégia que combina proteção inflacionária com exposição internacional. Perfeita para diversificar geograficamente e aproveitar oportunidades globais.',
      factors: [
        'Interesse em mercados internacionais',
        'Busca por diversificação geográfica',
        'Proteção cambial desejada',
        'Conhecimento intermediário do mercado'
      ],
      hasTimeLimit: true,
      timeLimit: '5 dias'
    },
    {
      id: 3,
      title: 'Renda Passiva Balanceada',
      tags: ['Dividendos', 'Renda Passiva', 'FIIs'],
      completion: 84,
      allocation: [
        { name: 'FIIs Diversificados', percentage: 40, color: '#9B59B6' },
        { name: 'Ações Dividendos', percentage: 35, color: '#E74C3C' },
        { name: 'Renda Fixa', percentage: 25, color: '#2ECC71' }
      ],
      reason: 'Foco em geração de renda passiva através de dividendos e aluguéis. Ideal para quem busca complementar a renda mensal com investimentos.',
      factors: [
        'Objetivo de renda passiva mensal',
        'Interesse em dividendos e aluguéis',
        'Perfil de longo prazo',
        'Tolerância a oscilações moderadas'
      ],
      hasTimeLimit: false
    },
    {
      id: 4,
      title: 'Proteção e Crescimento',
      tags: ['Proteção', 'Crescimento', 'Multimercado'],
      completion: 79,
      allocation: [
        { name: 'Fundos Multimercado', percentage: 50, color: '#8B5CF6' },
        { name: 'Tesouro IPCA+', percentage: 30, color: '#F59E0B' },
        { name: 'ETFs Setoriais', percentage: 20, color: '#10B981' }
      ],
      reason: 'Combinação de proteção inflacionária com estratégias ativas de gestão. Oferece potencial de crescimento com gestão profissional de riscos.',
      factors: [
        'Confiança em gestão profissional',
        'Busca por estratégias diferenciadas',
        'Proteção contra cenários adversos',
        'Flexibilidade de alocação'
      ],
      hasTimeLimit: true,
      timeLimit: '3 dias'
    }
  ],

  Crescimento: [
    {
      id: 1,
      title: 'Foco em Ações Growth',
      tags: ['Alto Crescimento', 'Ações', 'Small Caps'],
      completion: 83,
      allocation: [
        { name: 'Ações Growth', percentage: 50, color: '#F97316' },
        { name: 'Small Caps', percentage: 25, color: '#EF4444' },
        { name: 'Renda Fixa', percentage: 25, color: '#22C55E' }
      ],
      reason: 'Estratégia focada em empresas com alto potencial de crescimento. Ideal para investidores que buscam maximizar retornos de longo prazo com maior tolerância ao risco.',
      factors: [
        'Perfil de crescimento agressivo',
        'Horizonte de muito longo prazo',
        'Alta tolerância à volatilidade',
        'Conhecimento avançado do mercado acionário'
      ],
      hasTimeLimit: false
    },
    {
      id: 2,
      title: 'Diversificação Global Growth',
      tags: ['Internacional', 'Tecnologia', 'Inovação'],
      completion: 78,
      allocation: [
        { name: 'ETFs Tecnologia', percentage: 45, color: '#9B59B6' },
        { name: 'Ações Brasileiras', percentage: 30, color: '#E74C3C' },
        { name: 'REITs Internacionais', percentage: 25, color: '#2ECC71' }
      ],
      reason: 'Exposição a setores de alta inovação e mercados desenvolvidos. Perfeita para capturar tendências globais de crescimento e transformação digital.',
      factors: [
        'Interesse em tecnologia e inovação',
        'Visão de transformação digital',
        'Diversificação geográfica',
        'Aposta em mercados desenvolvidos'
      ],
      hasTimeLimit: true,
      timeLimit: '4 dias'
    },
    {
      id: 3,
      title: 'Setores Emergentes',
      tags: ['ESG', 'Sustentabilidade', 'Futuro'],
      completion: 75,
      allocation: [
        { name: 'ETFs ESG', percentage: 40, color: '#8B5CF6' },
        { name: 'Energia Renovável', percentage: 35, color: '#F59E0B' },
        { name: 'Tesouro IPCA+', percentage: 25, color: '#10B981' }
      ],
      reason: 'Foco em setores do futuro com critérios ESG. Ideal para investidores que acreditam na sustentabilidade como driver de crescimento de longo prazo.',
      factors: [
        'Interesse em sustentabilidade',
        'Visão de longo prazo em ESG',
        'Aposta em energia renovável',
        'Responsabilidade social'
      ],
      hasTimeLimit: false
    },
    {
      id: 4,
      title: 'Momentum e Valor',
      tags: ['Momentum', 'Value', 'Estratégia Ativa'],
      completion: 80,
      allocation: [
        { name: 'Ações Momentum', percentage: 45, color: '#3B82F6' },
        { name: 'Value Stocks', percentage: 30, color: '#F97316' },
        { name: 'Fundos Quantitativos', percentage: 25, color: '#22C55E' }
      ],
      reason: 'Combinação de estratégias momentum e value para capturar diferentes ciclos do mercado. Utiliza análise quantitativa para otimizar retornos.',
      factors: [
        'Conhecimento de estratégias quantitativas',
        'Interesse em análise técnica',
        'Busca por alpha no mercado',
        'Tolerância a estratégias complexas'
      ],
      hasTimeLimit: true,
      timeLimit: '2 dias'
    }
  ],

  Agressivo: [
    {
      id: 1,
      title: 'Máximo Crescimento Tech',
      tags: ['Alto Risco', 'Tecnologia', 'Disruptivo'],
      completion: 72,
      allocation: [
        { name: 'Ações Tech Growth', percentage: 60, color: '#EF4444' },
        { name: 'Criptomoedas', percentage: 25, color: '#8B5CF6' },
        { name: 'Startups/VC', percentage: 15, color: '#F59E0B' }
      ],
      reason: 'Portfólio ultra agressivo focado em tecnologias disruptivas. Para investidores experientes que buscam máximo potencial de retorno com alta tolerância ao risco.',
      factors: [
        'Perfil ultra agressivo',
        'Experiência avançada em investimentos',
        'Capital especulativo disponível',
        'Horizonte de muito longo prazo'
      ],
      hasTimeLimit: false
    },
    {
      id: 2,
      title: 'Revolução Digital',
      tags: ['Blockchain', 'IA', 'Web3'],
      completion: 68,
      allocation: [
        { name: 'Criptomoedas', percentage: 50, color: '#3B82F6' },
        { name: 'Ações IA/Blockchain', percentage: 30, color: '#10B981' },
        { name: 'DeFi Tokens', percentage: 20, color: '#F97316' }
      ],
      reason: 'Exposição total às tecnologias que estão revolucionando o mundo financeiro. Para visionários que acreditam na transformação digital completa.',
      factors: [
        'Conhecimento profundo em crypto',
        'Visão de revolução financeira',
        'Tolerância extrema ao risco',
        'Interesse em DeFi e Web3'
      ],
      hasTimeLimit: true,
      timeLimit: '24 horas'
    },
    {
      id: 3,
      title: 'Mercados Emergentes Extremos',
      tags: ['Emergentes', 'Fronteira', 'Alto Beta'],
      completion: 65,
      allocation: [
        { name: 'Ações Emergentes', percentage: 55, color: '#9B59B6' },
        { name: 'Commodities', percentage: 25, color: '#E74C3C' },
        { name: 'Forex Exóticas', percentage: 20, color: '#2ECC71' }
      ],
      reason: 'Foco em mercados de fronteira e ativos de altíssima volatilidade. Para investidores que buscam retornos extraordinários em mercados menos eficientes.',
      factors: [
        'Conhecimento de mercados emergentes',
        'Tolerância a volatilidade extrema',
        'Visão contrarian de mercado',
        'Capital de alto risco'
      ],
      hasTimeLimit: false
    },
    {
      id: 4,
      title: 'Estratégias Alternativas',
      tags: ['Hedge Funds', 'Derivativos', 'Alavancagem'],
      completion: 70,
      allocation: [
        { name: 'Hedge Funds', percentage: 40, color: '#8B5CF6' },
        { name: 'Derivativos', percentage: 35, color: '#EF4444' },
        { name: 'Private Equity', percentage: 25, color: '#F59E0B' }
      ],
      reason: 'Estratégias sofisticadas com uso de derivativos e alavancagem. Exclusivo para investidores qualificados com conhecimento avançado em instrumentos complexos.',
      factors: [
        'Investidor qualificado',
        'Conhecimento em derivativos',
        'Acesso a produtos sofisticados',
        'Gestão ativa de risco'
      ],
      hasTimeLimit: true,
      timeLimit: '6 horas'
    }
  ]
};

export const getRecommendationsByPortfolio = (type?: PortfolioType): PortfolioRecommendation[] => {
  return MockPortfolio[type || 'Balanceado'];
};

export const getRecommendationById = (portfolioType: PortfolioType, id: number): PortfolioRecommendation | undefined => {
  return MockPortfolio[portfolioType].find(rec => rec.id === id);
};

export const getPortfolioStats = (type: PortfolioType) => {
  const recommendations = MockPortfolio[type];
  const avgCompletion = recommendations.reduce((acc, rec) => acc + rec.completion, 0) / recommendations.length;
  const withTimeLimit = recommendations.filter(rec => rec.hasTimeLimit).length;

  return {
    totalRecommendations: recommendations.length,
    averageCompletion: Math.round(avgCompletion),
    limitedTimeOffers: withTimeLimit,
    portfolioType: type
  };
};


export const getSelectedRecommendation = (portfolioType: PortfolioType, recommendationId: number): PortfolioRecommendation | null => {
  const recommendations = MockPortfolio[portfolioType];
  return recommendations.find(rec => rec.id === recommendationId) || null;
};
export default MockPortfolio;