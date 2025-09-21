import React from "react";
import { View, Text } from "react-native";
import Svg, { G, Path, Line, Circle } from "react-native-svg";
import * as d3Shape from "d3-shape";

type PortfolioItem = {
  id: number;
  shortName: string;
  percentage: number;
  color: string;
};

interface Props {
  data: PortfolioItem[];
  year: number;
  title: string;
}

const DonutChart: React.FC<Props> = ({ data, year, title }) => {
  const size = 280;
  const innerRadius = 60;
  const outerRadius = 100;
  const centerX = size / 2;
  const centerY = size / 2;

  const labelOffsetFromOuterRadius = 8;
  const labelLineLength = 12;
  const dotRadius = 3;
  const maxTextWidth = 60;
  const textSpacingFromDot = 5;

  const arcs = d3Shape.pie<PortfolioItem>()
    .value((d) => d.percentage)
    .sort(null)(data);

  const arcGenerator = d3Shape.arc<d3Shape.PieArcDatum<PortfolioItem>>()
    .innerRadius(innerRadius)
    .outerRadius(outerRadius);

  return (
    <View style={{ alignItems: "center", justifyContent: "center", position: "relative" }}>
      <Svg width={size} height={size}>
        <G x={centerX} y={centerY}>
          {arcs.map((arc, index) => {
            const path = arcGenerator(arc);
            return (
              <Path
                key={index}
                d={path!}
                fill={arc.data.color}
              />
            );
          })}

          {arcs.map((arc, index) => {
            const angle = (arc.startAngle + arc.endAngle) / 2 - Math.PI / 2;
            const labelLineAnchorRadius = outerRadius + labelOffsetFromOuterRadius;

            const lineStartX = Math.cos(angle) * labelLineAnchorRadius;
            const lineStartY = Math.sin(angle) * labelLineAnchorRadius;

            const horizontalLineAnchorX = Math.cos(angle) * (labelLineAnchorRadius + labelLineLength);
            const horizontalLineAnchorY = Math.sin(angle) * (labelLineAnchorRadius + labelLineLength);

            const isLeft = horizontalLineAnchorX < 0;

            const dotCX = horizontalLineAnchorX + (isLeft ? -(labelLineLength + dotRadius) : (labelLineLength + dotRadius));
            const dotCY = horizontalLineAnchorY;

            return (
              <G key={`label-graphic-${index}`}>
                <Line
                  x1={lineStartX}
                  y1={lineStartY}
                  x2={horizontalLineAnchorX}
                  y2={horizontalLineAnchorY}
                  stroke="#666"
                  strokeWidth={1}
                />

                <Line
                  x1={horizontalLineAnchorX}
                  y1={horizontalLineAnchorY}
                  x2={dotCX}
                  y2={dotCY}
                  stroke="#666"
                  strokeWidth={1}
                />

                <Circle
                  cx={dotCX}
                  cy={dotCY}
                  r={dotRadius}
                  fill={arc.data.color}
                />
              </G>
            );
          })}
        </G>
      </Svg>

      {arcs.map((arc, index) => {
        const angle = (arc.startAngle + arc.endAngle) / 2 - Math.PI / 2;
        const labelLineAnchorRadius = outerRadius + labelOffsetFromOuterRadius;
        const horizontalLineAnchorX = Math.cos(angle) * (labelLineAnchorRadius + labelLineLength);
        const horizontalLineAnchorY = Math.sin(angle) * (labelLineAnchorRadius + labelLineLength);

        const isLeft = horizontalLineAnchorX < 0;
        const dotCX = horizontalLineAnchorX + (isLeft ? -(labelLineLength + dotRadius) : (labelLineLength + dotRadius));
        const dotCY = horizontalLineAnchorY;

        let textLeftPosition: number;
        let textAlignStyle: "left" | "right";

        if (isLeft) {
          textLeftPosition = centerX + (dotCX - dotRadius - textSpacingFromDot) - maxTextWidth;
          textAlignStyle = "right";
        } else {
          textLeftPosition = centerX + (dotCX + dotRadius + textSpacingFromDot);
          textAlignStyle = "left";
        }

        return (
          <Text
            key={`text-${index}`}
            style={{
              position: "absolute",
              left: textLeftPosition,
              top: centerY + dotCY - 6,
              color: "#fff",
              fontSize: 11,
              fontWeight: "500",
              textAlign: textAlignStyle,
              width: maxTextWidth,
            }}
          >
            {arc.data.shortName}
          </Text>
        );
      })}

      {/* Texto no centro */}
      <View style={{
        position: "absolute",
        alignItems: "center",
        top: centerY - 20,
        left: centerX - 50,
        width: 100,
      }}>
        <Text style={{
          color: "#fff",
          fontWeight: "600",
          fontSize: 14,
          textAlign: "center",
        }}>
          {title}
        </Text>
        <Text style={{
          color: "#888",
          fontSize: 16,
          fontWeight: "600",
          textAlign: "center",
          marginTop: 4,
        }}>
          {year}
        </Text>
      </View>
    </View>
  );
};

export default DonutChart;