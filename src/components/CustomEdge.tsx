import {
  BaseEdge,
  EdgeProps,
  getBezierPath,
  MarkerType,
  Node,
} from "@xyflow/react";
import { getEdgeStyle } from "../utils/edgeStyles";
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
    const edgeStyle = getEdgeStyle(sourceType, targetType);

    return {
      ...edgeStyle,
      markerEnd: MarkerType.ArrowClosed,
    };
  }, [source, target]);

  const onEdgeClick = useCallback(() => {
    if (removeEdge) {
      console.log(id);
      removeEdge(id);
    }
  }, [id, removeEdge]);

  return (
    <>
      {/* Gradient Definitions */}

      <defs>
        <linearGradient
          id="sensor-condition-gradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>

        <linearGradient
          id="condition-actuator-gradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>

        <linearGradient id="edge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>

        <linearGradient
          id="condition-condition-gradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#EF4444" />
        </linearGradient>

        <linearGradient
          id="sensor-actuator-gradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#F472B6" />
        </linearGradient>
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

      {/* Add filter for glow effect */}
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
    </>
  );
}
