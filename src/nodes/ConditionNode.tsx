import { Handle, type NodeProps, Position } from "@xyflow/react";
import { type ConditionNode } from "./types";

const ConditionNode = ({ data }: NodeProps<ConditionNode>) => {
  const condition = Object.keys(data.if[0])[0];
  const payload = data.if?.[0]?.[condition]?.[1] ?? "";
  return (
    <div style={{ textAlign: "start" }} className="react-flow__node-default">
      <div className="flex h-full items-center justify-center">
        <div>
          If ({"value"} {condition} {payload})
        </div>
      </div>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default ConditionNode;
