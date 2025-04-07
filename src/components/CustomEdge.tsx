import {
  BaseEdge,
  EdgeProps,
  getBezierPath,
  MarkerType,
  Node,
} from "@xyflow/react";
import { getEdgeStyle, generateAllGradients } from "../utils/edgeStyles";
import { useStoreNode } from "../store";
import { useShallow } from "zustand/shallow";
import { useCallback, useMemo } from "react";
import type { NodeType } from "../utils/edgeStyles";
import { Trash2 } from "lucide-react";
import { SelectorNode } from "../store/type";

const selectorNode: SelectorNode = (state) => ({
  removeEdge: state.removeEdge,
});

export function CustomEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  selected,
  source,
  target,
}: EdgeProps & { sourceNode?: Node; targetNode?: Node }) {
  const { removeEdge } = useStoreNode(useShallow(selectorNode));
  const [edgePath] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
  });

  const style = useMemo(() => {
    const sourceType = source.split("-")[0] as NodeType;
    const targetType = target.split("-")[0] as NodeType;
    const edgeStyle = getEdgeStyle(
      sourceType, 
      targetType, 
      sourceX, 
      sourceY, 
      targetX, 
      targetY
    );

    return {
      ...edgeStyle,
      markerEnd: MarkerType.ArrowClosed,
    };
  }, [source, target, sourceX, sourceY, targetX, targetY]);

  const onEdgeClick = useCallback(() => {
    if (removeEdge) {
      console.log(id);
      removeEdge(id);
    }
  }, [id, removeEdge]);

  // Generate all the possible gradient combinations for the defs section
  const allGradients = useMemo(() => 
    generateAllGradients(sourceX, sourceY, targetX, targetY), 
    [sourceX, sourceY, targetX, targetY]
  );

  return (
    <>
      {/* Gradient Definitions */}
      <defs>
        {allGradients}

        {/* Add filter for glow effect */}
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Background Path */}
      <path
        id={id}
        className="react-flow__edge-path-bg"
        d={edgePath}
        strokeWidth={6}
        stroke="#88888822"
        fill="none"
      />

      {/* Animated Edge */}
      <BaseEdge
        path={edgePath}
        style={{
          strokeWidth: style.strokeWidth,
          stroke: style.stroke,
        }}
        markerEnd={style.markerEnd}
        className={`react-flow__edge-path ${selected ? "selected" : ""}`}
        onClick={selected ? onEdgeClick : undefined}
      />
      <g
        transform={`translate(${(sourceX + targetX) / 2}, ${
          (sourceY + targetY) / 2
        })`}
        className="edge-button"
      >
        <circle
          r="12"
          fill="white"
          className="edge-button-bg"
          filter="url(#glow)"
        />
        {selected && (
          <foreignObject
            x="-12"
            y="-12"
            width="24"
            height="24"
            className="edge-button-icon"
            onClick={(event) => {
              if (selected) {
                event.stopPropagation();
                onEdgeClick();
              }
            }}
          >
            <div className="flex items-center justify-center w-full h-full">
              <Trash2 className="w-4 h-4 text-gray-600 hover:text-red-500 transition-colors" />
            </div>
          </foreignObject>
        )}
      </g>
    </>
  );
}
