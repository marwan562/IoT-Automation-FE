import { Handle, type NodeProps, Position } from "@xyflow/react";
import { type ActuatorNode } from "./types";
import { useState } from "react";
import useConnectMqtt from "../hooks/useConnectMqtt";

const ActuatorNode = ({ data }: NodeProps<ActuatorNode>) => {
  const [value, setValue] = useState<string>(data.status);

  // Subscribe to MQTT topic and update the value
  useConnectMqtt(data.topic, (message) => setValue(message));

  return (
    <div style={{ textAlign: "start" }} className="react-flow__node-default">
      <Handle type="target" position={Position.Top} />
      <ul className=" list-disc">
        <li className=" flex gap-1">Name: {data.label}</li>
        <li>Value: {value || "Idle"}</li>
      </ul>
    </div>
  );
};

export default ActuatorNode;
