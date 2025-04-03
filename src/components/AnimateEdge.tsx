import { BaseEdge, EdgeProps, getStraightPath } from "@xyflow/react";
import { useState, useEffect } from "react";

export function AnimatedEdge({
  sourceX,
  sourceY,
  targetX,
  targetY,
  style = {},
  markerEnd,
  data,
}: EdgeProps) {
  const [animationSpeed, setAnimationSpeed] = useState(20);
  const [edgePath] = getStraightPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
  });

  // Update animation speed based on data flow
  useEffect(() => {
    if (data?.value) {
      const newSpeed = Math.max(5, 20 - Number(data.value));
      setAnimationSpeed(newSpeed);
    }
  }, [data?.value]);

  return (
    <>
      <BaseEdge
        path={edgePath}
        markerEnd={markerEnd}
        style={{
          ...style,
          strokeWidth: 2,
          stroke: "url(#edge-gradient)",
          animation: `flow ${animationSpeed}s linear infinite`,
        }}
      />
    </>
  );
}
