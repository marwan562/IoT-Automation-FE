import { Handle, type NodeProps, Position } from "@xyflow/react";
import { type DeviceLoggerNode } from "./types";

const DeviceLoggerNode = ({ data, selected }: NodeProps<DeviceLoggerNode>) => {
  return (
    <div className="react-flow__node-default">
      {data.label}
      <span>selected: {selected}</span>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default DeviceLoggerNode;
