import { CSSProperties } from "react";
import React from "react";

export type NodeType =
  | "sensor"
  | "condition"
  | "filter"
  | "actuator"
  | "dateTime"
  | "debugger"
  | "timeout";

// Node type base colors
export const nodeColors: Record<NodeType, { from: string; to: string }> = {
  sensor: { from: "#3B82F6", to: "#60A5FA" }, // Blue
  condition: { from: "#8B5CF6", to: "#A78BFA" }, // Purple
  filter: { from: "#EC4899", to: "#F472B6" }, // Pink
  actuator: { from: "#3B82F6", to: "#60A5FA" }, // Blue 
  dateTime: { from: "#F59E0B", to: "#FBBF24" }, // yellow 
  debugger: { from: "#10B981", to: "#34D399" }, // Green
  timeout: { from: "#F59E0B", to: "#FBBF24" }, // Amber
};

// Dynamic gradient generation with direction awareness
export const getGradientId = (
  sourceType: NodeType, 
  targetType: NodeType,
  sourceX: number,
  sourceY: number,
  targetX: number,
  targetY: number
): string => {
  // Create a unique ID based on the actual positions
  // This ensures we create a new gradient when the direction changes
  const isLeftToRight = sourceX <= targetX;
  return `${sourceType}-to-${targetType}-gradient-${isLeftToRight ? 'ltr' : 'rtl'}`;
};

export const getEdgeStyle = (
  sourceType: NodeType,
  targetType: NodeType,
  sourceX: number,
  sourceY: number,
  targetX: number,
  targetY: number
): CSSProperties => {
  const gradientId = getGradientId(sourceType, targetType, sourceX, sourceY, targetX, targetY);
  
  return {
    stroke: `url(#${gradientId})`,
    strokeWidth: 2,
    animation: "dash 2s linear infinite"
  };
};

// Function to generate all possible gradients for the defs section
export const generateAllGradients = (
  sourceX: number,
  sourceY: number, 
  targetX: number,
  targetY: number
): React.ReactElement[] => {
  const nodeTypes: NodeType[] = ["sensor", "actuator", "condition", "filter", "dateTime", "debugger", "timeout"];
  const gradients: React.ReactElement[] = [];
  
  
  nodeTypes.forEach(sourceType => {
    nodeTypes.forEach(targetType => {
      // Create LTR (left-to-right) gradient
      const ltrId = getGradientId(sourceType, targetType, 0, 0, 100, 0); // Mock coords for LTR
      const sourceColor = nodeColors[sourceType];
      const targetColor = nodeColors[targetType];
      
      gradients.push(
        React.createElement(
          'linearGradient',
          {
            key: ltrId,
            id: ltrId,
            x1: "0%",
            y1: "0%",
            x2: "100%",
            y2: "0%"
          },
          React.createElement('stop', { offset: "0%", stopColor: sourceColor.from }),
          React.createElement('stop', { offset: "50%", stopColor: sourceColor.to }),
          React.createElement('stop', { offset: "100%", stopColor: targetColor.to })
        )
      );
      
      // Create RTL (right-to-left) gradient - with colors reversed
      const rtlId = getGradientId(sourceType, targetType, 100, 0, 0, 0); // Mock coords for RTL
      
      gradients.push(
        React.createElement(
          'linearGradient',
          {
            key: rtlId,
            id: rtlId,
            x1: "0%",
            y1: "0%",
            x2: "100%",
            y2: "0%"
          },
          React.createElement('stop', { offset: "0%", stopColor: targetColor.to }),
          React.createElement('stop', { offset: "50%", stopColor: targetColor.from }),
          React.createElement('stop', { offset: "50%", stopColor: sourceColor.to }),
          React.createElement('stop', { offset: "100%", stopColor: sourceColor.from })
        )
      );
    });
  });
  
  return gradients;
};
