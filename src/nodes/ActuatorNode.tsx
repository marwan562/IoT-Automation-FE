import { Handle, type NodeProps, Position } from "@xyflow/react";
import { type ActuatorNode } from "./types";
import React, { useState, useRef } from "react";
import useConnectMqtt from "../hooks/useConnectMqtt";

const ActuatorNode = ({ data, id }: NodeProps<ActuatorNode>) => {
  const [text, setText] = useState<string>(data.label);
  const [value, setValue] = useState<string>(data.status);
  const ref = useRef<HTMLInputElement>(null);

  useConnectMqtt(data.topic, (message) => setValue(message));

  const textHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  const keyDownHandler = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      console.log("Enter key pressed");
      ref.current?.blur();
      alert("Enter key pressed");
    }
  };

  return (
    <div style={{ textAlign: "start" }} className="react-flow__node-default">
      <Handle type="target" position={Position.Top} />
      <ul style={{ listStyleType: "none" }}>
        <li>Id: {id}</li>
        <li>
          Name:{" "}
          <input
            ref={ref}
            type="text"
            value={text}
            style={{ width: "100%", border: "none" }}
            onKeyDown={keyDownHandler}
            onChange={textHandler}
          />
        </li>
        <li>Value: {value}</li> {/* Updated value */}
      </ul>
    </div>
  );
};

export default ActuatorNode;
