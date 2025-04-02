import { Handle, type NodeProps, Position } from "@xyflow/react";
import { type SensorsDeviceNode } from "./types";
import { useState } from "react";
import useConnectMqtt from "../hooks/useConnectMqtt";

const SensorsDeviceNode = ({ data }: NodeProps<SensorsDeviceNode>) => {
  const [value, setValue] = useState(data.value);

  // Subscribe to MQTT topic and update the value
  useConnectMqtt(data.topic, (message) => setValue(message));

  return (
    <div
      style={{ textAlign: "start" }}
      className="react-flow__node-default w-full"
    >
      <ul style={{ listStyleType: "none" }}>
        <li className=" flex">Name: {data.label}</li>
        <li>Topic: {data.topic || "No topic"}</li>
        <li>Value: {value || "Idle"}</li>
      </ul>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default SensorsDeviceNode;
