import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

const TestSVG = () => {
  return (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#000'
    }}>
      <Text style={{ color: '#fff', marginBottom: 20, fontSize: 18 }}>
        Teste SVG v12.1.1:
      </Text>
      <Svg height="100" width="100">
        <Circle
          cx="50"
          cy="50"
          r="40"
          stroke="blue"
          strokeWidth="2"
          fill="red"
        />
      </Svg>
      <Text style={{ color: '#fff', marginTop: 20 }}>
        Se você vê um círculo vermelho, funcionou! 🎉
      </Text>
    </View>
  );
};

export default TestSVG;