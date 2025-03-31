import { Handle, type NodeProps, Position } from "@xyflow/react";
import { type SensorsDeviceNode } from "./types";
import { useRef, useState } from "react";
import useConnectMqtt from "../hooks/useConnectMqtt";

const SensorsDeviceNode = ({ data, id }: NodeProps<SensorsDeviceNode>) => {
  const inputRef = useRef<HTMLInputElement>(null); // Ref to store the input value
  const [value, setValue] = useState(data.value);

  // Subscribe to MQTT topic and update the value
  useConnectMqtt(data.topic, (message) => setValue(message));

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && inputRef.current) {
      // Update the node's label in the main state
      data.label = inputRef.current.value;
      console.log(`Updated label for node ${id}:`, inputRef.current.value);
    }
  };

  return (
    <div
      style={{ textAlign: "start" }}
      className="react-flow__node-default w-full"
    >
      <ul style={{ listStyleType: "none" }}>
        <li>Id: {id}</li>
        <li>
          Name:
          <input
            ref={inputRef} // Attach the ref to the input
            className="w-full"
            defaultValue={data.label} // Use defaultValue to avoid re-renders
            onKeyDown={handleKeyDown} // Handle "Enter" key press
          />
        </li>
        <li>Value: {value}</li>
        <li>Topic: {data.topic}</li>
      </ul>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default SensorsDeviceNode;
