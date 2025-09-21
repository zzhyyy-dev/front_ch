import styled from 'styled-components/native';

export const Container = styled.View`
  flex: 1;
  background-color: #000;
`;

export const SafeArea = styled.SafeAreaView`
  flex: 1;
`;

export const Header = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
`;

export const BackButton = styled.TouchableOpacity`
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  border-radius: 20px;
`;

export const BackIcon = styled.Text`
  color: #fff;
  font-size: 24px;
  font-weight: 600;
`;

export const HeaderTitle = styled.Text`
  color: #fff;
  font-size: 18px;
  font-weight: 600;
`;

export const HeaderSpacer = styled.View`
  width: 40px;
`;

export const ScrollContainer = styled.ScrollView`
  flex: 1;
  padding: 0 20px;
`;

export const RecommendationsSection = styled.View`
  padding-top: 24px;
  padding-bottom: 32px;
`;

export const RecommendationCard = styled.View`
  background-color: #262626;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 16px;
`;

export const CardType = styled.Text`
  color: #fff;
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 4px;
`;

export const CardRisk = styled.Text`
  color: #A0A0A0;
  font-size: 14px;
  margin-bottom: 4px;
`;

export const CardReturn = styled.Text`
  color: #A0A0A0;
  font-size: 14px;
  margin-bottom: 20px;
`;

export const SelectButton = styled.TouchableOpacity`
  background-color: #3b82f6;
  border-radius: 8px;
  padding: 12px;
  align-items: center;
  width: 100%;
`;

export const SelectButtonText = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: 600;
`;