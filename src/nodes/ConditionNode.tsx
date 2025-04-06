import { Handle, type NodeProps, Position } from "@xyflow/react";
import { SensorsDeviceNode, type ConditionNode } from "./types";
import { Split, AlertTriangle } from "lucide-react";
import { useState, useEffect, memo, useCallback, useRef } from "react";
import "../styles/handles-condition.css";
import { ConditionConfig, Operator, ValueType } from "../types";
import { useStoreNode } from "../store";
import { useShallow } from "zustand/shallow";
import { ConditionEvaluator } from "../services/conditionEvaluator";
import { SelectorNode } from "../store/type";

const selectorNode: SelectorNode = (state) => ({
  getSourceNodes: state.getSourceNodes,
});

const ConditionNode = ({ data, selected, id }: NodeProps<ConditionNode>) => {
  const condition = Object.keys(data.if[0])[0] as Operator;
  const payload = data.if?.[0]?.[condition]?.[1] ?? "";
  const [isValid, setIsValid] = useState(false);
  const [type, setType] = useState<ValueType>("number");
  const { getSourceNodes } = useStoreNode(useShallow(selectorNode));
  const sourceNodes = getSourceNodes?.(id) ?? [];
  const prevValueRef = useRef(data.value);

  // Get the value from connected sensor
  const getSensorValue = useCallback(() => {
    if (
      Array.isArray(sourceNodes) &&
      sourceNodes.length > 0 &&
      prevValueRef.current !== data.value
    ) {
      prevValueRef.current = data.value;
      // Assuming the first source node is the sensor
      const sensorNode = sourceNodes[0] as SensorsDeviceNode;
      return sensorNode?.data?.value ?? "value";
    }
    return data.value;
  }, [sourceNodes, data.value]);

  // Update type based on sensor value
  useEffect(() => {
    const value = getSensorValue();
    const typeofValue = typeof value;
    if (typeofValue === "number") {
      setType("number");
    } else if (typeofValue === "string") {
      setType("text");
    }
  }, [getSensorValue, data.value]);

  // Evaluate condition when sensor data changes
  useEffect(() => {
    const value = getSensorValue() ?? "value";

    const config: ConditionConfig = {
      operator: condition,
      value,
      target: payload,
      type,
    };

    setIsValid(ConditionEvaluator.evaluate(config));
  }, [getSensorValue, condition, payload, type]);

  // Get the current value to display
  const currentValue = getSensorValue() ?? "value";

  return (
    <div
      className={`
        shadow-lg rounded-lg border-2
        ${selected ? "border-purple-500" : "border-gray-200"}
        ${isValid ? "bg-green-50" : "bg-red-50"}
        transition-all duration-300 ease-in-out
        hover:shadow-xl transform hover:-translate-y-1
        min-w-[250px]
      `}
    >
      {/* Header */}
      <div
        className="bg-gradient-to-r from-purple-500 to-purple-600 
                    text-white px-4 py-2 rounded-t-lg 
                    flex items-center justify-between"
      >
        <div className="flex items-center gap-2">
          <Split className="w-5 h-5" />
          <span className="font-semibold">Condition</span>
        </div>
        <AlertTriangle
          className={`w-4 h-4 transition-opacity
            ${isValid ? "opacity-0" : "opacity-100"}`}
        />
      </div>

      {/* Body */}
      <div className="px-4 py-3">
        <div className="space-y-3">
          {/* Condition Expression */}
          <div
            className="flex items-center justify-center space-x-2 
                        font-mono text-sm p-2 rounded-lg
                        bg-white/50 backdrop-blur-sm shadow-inner"
          >
            <span className="text-purple-700">if</span>
            <span className="px-2 py-1 bg-purple-100 rounded text-purple-700">
              {String(currentValue)}
            </span>
            <span className="text-purple-500 font-bold">{condition}</span>
            <span className="px-2 py-1 bg-purple-100 rounded text-purple-700">
              {payload}
            </span>
          </div>

          {/* Result */}
          <div
            className={`
            text-center text-sm font-medium rounded-full px-3 py-1
            transition-colors duration-300
            ${
              isValid
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }
          `}
          >
            {isValid ? "Condition Met" : "Condition Not Met"}
          </div>
        </div>
      </div>

      {/* Handles */}
      {/* Handles with Path Indicators */}
      <div className={`condition-node ${isValid ? "valid" : "invalid"}`}>
        <div className="flex justify-center gap-8 px-4 py-2 border-t border-gray-200">
          <div
            className={`
        flex items-center gap-2 text-xs font-medium
        ${isValid ? "text-green-600" : "text-gray-400"}
        transition-colors duration-300
      `}
          >
            <div
              className={`
          w-2 h-2 rounded-full
          ${isValid ? "bg-green-500" : "bg-gray-300"}
          transition-colors duration-300
        `}
            />
            <span>True Path</span>
          </div>
          <div
            className={`
          flex items-center gap-2 text-xs font-medium
          ${!isValid ? "text-red-600" : "text-gray-400"}
          transition-colors duration-300
        `}
          >
            <div
              className={`
          w-2 h-2 rounded-full
          ${!isValid ? "bg-red-500" : "bg-gray-300"}
          transition-colors duration-300
        `}
            />
            <span>False Path</span>
          </div>
        </div>
        <Handle
          type="target"
          position={Position.Top}
          className="condition-handle"
          style={{ top: -4 }}
        />

        <Handle
          type="source"
          position={Position.Bottom}
          className="condition-handle true-path"
          style={{ bottom: -4, left: "30%" }}
          id="true"
        />
        <Handle
          type="source"
          position={Position.Bottom}
          className="condition-handle false-path"
          style={{ bottom: -4, left: "70%" }}
          id="false"
        />
      </div>
    </div>
  );
};

export default memo(ConditionNode);
