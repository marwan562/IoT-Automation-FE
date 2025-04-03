
type NodeType = "sensor" | "condition" | "actuator";

export const getEdgeStyle = (sourceType: NodeType, targetType: NodeType) => {
  const styles: Record<
    NodeType,
    Record<NodeType, { stroke: string; strokeWidth: number; animation: string }>
  > = {
    sensor: {
      condition: {
        stroke: "url(#sensor-condition-gradient)",
        strokeWidth: 2,
        animation: "flow 15s linear infinite",
      },
      sensor: {
        stroke: "url(#edge-gradient)",
        strokeWidth: 2,
        animation: "flow 20s linear infinite",
      },
      actuator: {
        stroke: "url(#edge-gradient)",
        strokeWidth: 2,
        animation: "flow 20s linear infinite",
      },
    },
    condition: {
      actuator: {
        stroke: "url(#condition-actuator-gradient)",
        strokeWidth: 2,
        animation: "flow 15s linear infinite",
      },
      sensor: {
        stroke: "url(#edge-gradient)",
        strokeWidth: 2,
        animation: "flow 20s linear infinite",
      },
      condition: {
        stroke: "url(#edge-gradient)",
        strokeWidth: 2,
        animation: "flow 20s linear infinite",
      },
    },
    actuator: {
      sensor: {
        stroke: "url(#edge-gradient)",
        strokeWidth: 2,
        animation: "flow 20s linear infinite",
      },
      condition: {
        stroke: "url(#edge-gradient)",
        strokeWidth: 2,
        animation: "flow 20s linear infinite",
      },
      actuator: {
        stroke: "url(#edge-gradient)",
        strokeWidth: 2,
        animation: "flow 20s linear infinite",
      },
    },
  };

  return (
    styles[sourceType]?.[targetType] || {
      stroke: "url(#edge-gradient)",
      strokeWidth: 2,
      animation: "flow 20s linear infinite",
    }
  );
};
