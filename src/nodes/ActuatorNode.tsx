import { Handle, type NodeProps, Position } from "@xyflow/react";
import { type ActuatorNode } from "./types";
import { useState, useRef } from "react";
import useConnectMqtt from "../hooks/useConnectMqtt";

const ActuatorNode = ({ data, id }: NodeProps<ActuatorNode>) => {
  const [value, setValue] = useState<string>(data.status);
  const ref = useRef<HTMLInputElement>(null);
  const TopicRef = useRef<HTMLInputElement>(null);
  const handleTopic = () => {
    // Update the node's label in the main state
    if (TopicRef.current) {
      data.topic = TopicRef.current.value;
      console.log(`Updated topic for node ${id}:`, TopicRef.current.value);
      alert(data.topic);
    }
  };

  // Subscribe to MQTT topic and update the value
  useConnectMqtt(data.topic, (message) => setValue(message));

  const handleName = () => {
    if (ref.current) {
      // Update the node's label in the main state
      data.label = ref.current.value;
      console.log(`Updated label for node ${id}:`, ref.current.value);
    }
  };

  console.log(data.topic);

  return (
    <div style={{ textAlign: "start" }} className="react-flow__node-default">
      <Handle type="target" position={Position.Top} />
      <ul className=" list-disc">
        <li>Id: {id}</li>
        <li>
          Name:{" "}
          <input
            ref={ref}
            type="text"
            defaultValue={data.label}
            style={{ width: "100%", border: "none" }}
            onBlur={handleName}
          />
        </li>
        <li>
          Subscribe Topic:{" "}
          <input
            ref={TopicRef}
            type="text"
            defaultValue={data.topic}
            style={{ width: "100%", border: "none" }}
            onBlur={handleTopic}
          />
        </li>
        <li>Value: {value}</li> {/* Updated value */}
      </ul>
    </div>
  );
};

export default ActuatorNode;
