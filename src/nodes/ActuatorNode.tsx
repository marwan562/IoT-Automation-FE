import { Handle, type NodeProps, Position } from "@xyflow/react";
import { type ActuatorNode } from "./types";
import { memo, useState } from "react";
import useConnectMqtt from "../hooks/useConnectMqtt";
import { Power, Zap, Activity } from "lucide-react";
import { nodeColors } from "../utils/edgeStyles";

const ActuatorNode = ({
  data,
  selected,
  isConnectable,
}: NodeProps<ActuatorNode>) => {
  const [value, setValue] = useState<string>(data.status);
  const [isActive, setIsActive] = useState(false);

  // Subscribe to MQTT topic and update the value
  useConnectMqtt(
    data.topic,
    (message) => {
      setValue(message);
      setIsActive(true);
      console.log("actuator", message);
      setTimeout(() => setIsActive(false), 1000);
    },
    [data.topic]
  );
  console.log("actuator", data);

  // Determine actuator status
  const isOn = value?.toLowerCase() === "on" || value === "1";
  const statusColor = isOn ? "bg-green-500" : "bg-red-500";
  
  // Get actuator colors from our color system
  const actuatorColor = nodeColors.actuator;

  return (
    <div
      style={{border: `2px solid ${selected ? actuatorColor.from : "white"}`}}
      className={`
        shadow-lg rounded-lg bg-white border-2 
        transition-all duration-300 ease-in-out
        hover:shadow-xl transform hover:-translate-y-1
        min-w-[220px]
      `}
    >
      {/* Header */}
      <div
        className="text-white px-4 py-2 rounded-t-lg 
                    flex items-center justify-between"
        style={{
          background: `linear-gradient(to right, ${actuatorColor.from}, ${actuatorColor.to})`
        }}
      >
        <div className="flex items-center gap-2">
          <Power className="w-5 h-5" />
          <span className="font-semibold truncate">
            {data.label || "Actuator"}
          </span>
        </div>
        <Activity
          className={`w-4 h-4 transition-all duration-200
            ${isActive ? "text-yellow-300 scale-125" : "text-white scale-100"}`}
        />
      </div>

      {/* Body */}
      <div className="px-4 py-3 bg-gray-50">
        <div className="space-y-3">
          {/* Topic */}
          <div className="flex items-center text-sm text-gray-600">
            <span className="font-medium mr-2">Topic:</span>
            <span className="font-mono text-xs bg-gray-200 px-2 py-0.5 rounded">
              {data.topic || "No topic"}
            </span>
          </div>

          {/* Status */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap
                className={`w-4 h-4 ${
                  isOn ? "text-green-500" : "text-gray-400"
                }`}
              />
              <span className="text-sm font-medium text-gray-600">Status:</span>
            </div>
            <div
              className={`
              flex items-center gap-2 px-3 py-1 rounded-full
              ${
                isOn ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
              }
              ${isActive ? "animate-pulse" : ""}
              font-medium text-sm
            `}
            >
              <div className={`w-2 h-2 rounded-full ${statusColor}`} />
              {value || "Idle"}
            </div>
          </div>
        </div>
      </div>

      {/* Handle */}
      <Handle
        type="target"
        isConnectable={isConnectable}
        position={Position.Top}
        style={{ 
          top: -6,
          backgroundColor: actuatorColor.from 
        }}
        className={`actuator-handle actuator-handle-target`}
      />
    </div>
  );
};

export default memo(ActuatorNode);
