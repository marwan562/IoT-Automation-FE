import { CSSProperties } from "react";

export type NodeType = "sensor" | "condition" | "actuator";

const gradientMap: Record<string, string> = {
  "sensor->condition": "url(#sensor-condition-gradient)",
  "condition->actuator": "url(#condition-actuator-gradient)",
  "condition->condition": "url(#condition-condition-gradient)",
  "sensor->sensor": "url(#edge-gradient)",
  "actuator->actuator": "url(#edge-gradient)",
  "actuator->condition": "url(#edge-gradient)",
  "sensor->actuator": "url(#edge-gradient)",
  "actuator->sensor": "url(#sensor-actuator-gradient)",
  "condition->sensor": "url(#sensor-condition-gradient)",
};

export const getEdgeStyle = (
  sourceType: NodeType,
  targetType: NodeType
): CSSProperties => {
  const key = `${sourceType}->${targetType}`;
  return {
    stroke: gradientMap[key] || "url(#edge-gradient)",
    strokeWidth: 2,
    animation: "dash 2s linear infinite", // Restored animation property for visual consistency
  };
};
