import { BaseEdge, EdgeProps, getStraightPath, Node } from "@xyflow/react";
import { getEdgeStyle } from "../utils/edgeStyles";

export function CustomEdge({
  sourceX,
  sourceY,
  targetX,
  targetY,
  style = {},
  markerEnd,
  sourceNode,
  targetNode,
}: EdgeProps & { sourceNode?: Node; targetNode?: Node }) {
  const [edgePath] = getStraightPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
  });

  const edgeStyle = getEdgeStyle(
    sourceNode?.type as "sensor" | "condition" | "actuator",
    targetNode?.type as "sensor" | "condition" | "actuator"
  );

  return (
    <BaseEdge
      path={edgePath}
      markerEnd={markerEnd}
      style={{
        ...style,
        ...edgeStyle,
      }}
    />
  );
}
