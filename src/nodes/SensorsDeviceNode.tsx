import { Handle, type NodeProps, Position } from "@xyflow/react";
import { type SensorsDeviceNode } from "./types";
import { memo, useEffect, useState } from "react";
import useConnectMqtt from "../hooks/useConnectMqtt";
import { ThermometerSun, Activity } from "lucide-react";
import { SelectorNode } from "../store/type";
import { useStoreNode } from "../store";
import { useShallow } from "zustand/shallow";
import { nodeColors } from "../utils/edgeStyles";

const selectorNode: SelectorNode = (state) => ({
  getTargetNodes: state.getTargetNodes,
  updateNodeData: state.updateNodeData,
});

const SensorsDeviceNode = ({
  id,
  data,
  selected,
  isConnectable,
}: NodeProps<SensorsDeviceNode>) => {
  const [value, setValue] = useState(data.value);
  const [isActive, setIsActive] = useState(false);
  const { getTargetNodes, updateNodeData } = useStoreNode(
    useShallow(selectorNode)
  );

  // Subscribe to MQTT topic and update the value
  useConnectMqtt(
    data.topic,
    (message) => {
      setValue(message);
      setIsActive(true);
      // Reset active state after animation
      setTimeout(() => setIsActive(false), 1000);
    },

    [data.topic]
  );

  useEffect(() => {
    const targetNodes = getTargetNodes?.(id) ?? [];

    if (Array.isArray(targetNodes) && targetNodes.length > 0) {
      // Update all connected nodes, not just the first one
      targetNodes.forEach((targetNode) => {
        if (targetNode) {
          updateNodeData?.(targetNode.id, {
            value,
          });
        }
      });
    }
  }, [value, id, getTargetNodes, updateNodeData]);

  // Get sensor colors from our color system
  const sensorColor = nodeColors.sensor;

  return (
    <div
      style={{ border: `2px solid ${selected ? sensorColor.from : "white"}` }}
      className={`
        shadow-lg rounded-lg bg-white border-2 
        transition-all duration-200 ease-in-out
        hover:shadow-xl transform hover:-translate-y-1
        min-w-[200px]
      `}
    >
      {/* Header */}
      <div
        className="text-white px-4 py-2 rounded-t-lg 
                    flex items-center justify-between"
        style={{
          background: `linear-gradient(to right, ${sensorColor.from}, ${sensorColor.to})`,
        }}
      >
        <div className="flex items-center gap-2">
          <ThermometerSun className="w-5 h-5" />
          <span className="font-semibold truncate">
            {data.label || "Sensor"}
          </span>
        </div>
        <Activity
          className={`w-4 h-4 transition-all duration-200
          ${isActive ? "text-green-300 scale-125" : "text-white scale-100"}`}
        />
      </div>

      {/* Body */}
      <div className="px-4 py-3 bg-gray-50">
        <div className="space-y-2">
          {/* Topic */}
          <div className="flex items-center text-sm text-gray-600">
            <span className="font-medium mr-2">Topic:</span>
            <span className="font-mono text-xs bg-gray-200 px-2 py-0.5 rounded">
              {data.topic || "No topic"}
            </span>
          </div>

          {/* Value */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">Value:</span>
            <div
              className={`
              px-3 py-1 rounded-full text-sm font-medium
              ${
                value
                  ? "bg-blue-100 text-blue-800"
                  : "bg-gray-100 text-gray-600"
              }
              ${isActive ? "animate-pulse" : ""}
            `}
            >
              {value}
            </div>
          </div>
        </div>
      </div>

      {/* Handle */}
      <Handle
        type="source"
        position={Position.Bottom}
        id="source"
        style={{
          bottom: -4,
          backgroundColor: sensorColor.to,
        }}
        className="react-flow__handle-source"
        isConnectable={isConnectable}
      />
    </div>
  );
};

export default memo(SensorsDeviceNode);
