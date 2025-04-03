import { Handle, type NodeProps, Position } from "@xyflow/react";
import { Operator, type ConditionNode } from "./types";
import { Split, AlertTriangle } from "lucide-react";
import { useState, useEffect, memo } from "react";
import { ConditionEvaluator } from "../services/conditionEvaluator";
import "../styles/handles-condition.css";
import { ConditionConfig, ValueType } from "../types";

const ConditionNode = ({ data, selected }: NodeProps<ConditionNode>) => {
  const condition = Object.keys(data.if[0])[0];
  const payload = data.if?.[0]?.[condition]?.[1] ?? "";
  const [isValid, setIsValid] = useState(false);
  const [result, setResult] = useState({ isValid: false });

  useEffect(() => {
    // Ensure proper typing of the configuration
    const config: ConditionConfig = {
      value: String(data.value || ""),
      operator: data.operator as Operator,
      target:
        data.type === "number" ? Number(data.target) : String(data.target),
      type: (data.type || "number") as ValueType,
    };

    const evaluationResult = ConditionEvaluator.evaluate(config);
    setResult(evaluationResult);
  }, [data]);

  // Evaluate condition when data changes
  useEffect(() => {
    const value = data.value ?? "";
    setIsValid(evaluateCondition(value, condition, payload));
  }, [data.value, condition, payload]);

  const evaluateCondition = (value: any, operator: string, target: any) => {
    switch (operator) {
      case ">":
        return Number(value) > Number(target);
      case "<":
        return Number(value) < Number(target);
      case ">=":
        return Number(value) >= Number(target);
      case "<=":
        return Number(value) <= Number(target);
      case "==":
        return value == target;
      case "!=":
        return value != target;
      default:
        return false;
    }
  };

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
              {data.value ?? "value"}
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
      <div className={`condition-node ${result.isValid ? "valid" : "invalid"}`}>
        <Handle
          type="target"
          position={Position.Top}
          className="condition-handle"
          style={{ top: -4 }}
        />
        <div className="condition-content">
          <div className="condition-expression">
            {String(data.value ?? "")} {String(data.operator ?? "")}{" "}
            {String(data.target ?? "")}
          </div>
          <div
            className={`condition-status ${
              result.isValid ? "valid" : "invalid"
            }`}
          >
            {result.isValid ? "Condition Met" : "Condition Not Met"}
          </div>
        </div>

        <Handle
          type="source"
          position={Position.Bottom}
          className="condition-handle true-path"
          style={{ bottom: -11, left: "30%" }}
          id={"true"}
        />
        <Handle
          type="source"
          position={Position.Bottom}
          className="condition-handle false-path"
          style={{ bottom: -11, left: "70%" }}
          id={"false"}
        />
      </div>
    </div>
  );
};

export default memo(ConditionNode);
