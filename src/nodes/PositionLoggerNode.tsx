import { Handle, Position, type NodeProps } from "@xyflow/react";
import { type PositionLoggerNode } from "./types";

export function PositionLoggerNode({
  positionAbsoluteX,
  positionAbsoluteY,
  data,
  isConnectable,
}: NodeProps<PositionLoggerNode>) {
  const x = `${Math.round(positionAbsoluteX)}px`;
  const y = `${Math.round(positionAbsoluteY)}px`;

  return (
    <div className="react-flow__node-default">
      {data.label && <div>{data.label}</div>}
      <div>
        {x} {y}
      </div>

      <Handle type="target" position={Position.Top} isConnectable={isConnectable} />
      <Handle type="source" position={Position.Bottom} isConnectable={isConnectable} />
    </div>
  );
}