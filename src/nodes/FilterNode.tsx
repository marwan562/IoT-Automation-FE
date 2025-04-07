import { Handle, type NodeProps, Position } from "@xyflow/react";
import { type FilterNode } from "./types";
import { memo, useEffect, useState } from "react";
import { Filter, Activity } from "lucide-react";
import { SelectorNode } from "../store/type";
import { useStoreNode } from "../store";
import { useShallow } from "zustand/shallow";
import { nodeColors } from "../utils/edgeStyles";
import { ConditionEvaluator } from "../services/conditionEvaluator";
import ConditionExpression from "../components/ConditionExpression";

const selectorNode: SelectorNode = (state) => ({
  getTargetNodes: state.getTargetNodes,
  updateNodeData: state.updateNodeData,
  getSourceNodes: state.getSourceNodes,
});

const FilterNode = ({
  id,
  data,
  selected,
  isConnectable,
}: NodeProps<FilterNode>) => {
  const [inputValue, setInputValue] = useState<any>(null);
  const [outputValue, setOutputValue] = useState<any>(null);
  const [isActive, setIsActive] = useState(false);
  const [isFiltering, setIsFiltering] = useState(false);
  
  const { getTargetNodes, updateNodeData, getSourceNodes } = useStoreNode(
    useShallow(selectorNode)
  );

  // Get filter colors from our color system
  const filterColor = nodeColors.filter;

  // When receiving data from a source node
  useEffect(() => {
    let idTimeout: NodeJS.Timeout;
    const sourceNodes = getSourceNodes?.(id) ?? [];

    if (sourceNodes.length > 0) {
      // Monitor for changes from source nodes
        sourceNodes.forEach(sourceNode => {
          if (sourceNode && sourceNode.data && sourceNode.data.value !== inputValue && sourceNode.data.value !== undefined) {
            setInputValue(sourceNode.data.value);
            setIsActive(true);
            idTimeout = setTimeout(() => setIsActive(false), 1000);
          }
        });

      return () => {
        clearTimeout(idTimeout);
      };
    }
  }, [id, getSourceNodes, inputValue,data.value]);

  // Apply filter and propagate data
  useEffect(() => {
    if (inputValue !== null) {
      setIsFiltering(true);
      
      // Apply the filter based on the condition
      const config = {
        value: inputValue,
        operator: data.operator,
        target: data.filterValue,
        type: data.valueType
      }

      const passesFilter = ConditionEvaluator.evaluate(config);

      try {
        
        // Update output value if it passes the filter
        if (passesFilter) {
          setOutputValue(inputValue);
          // Propagate to connected nodes
          const targetNodes = getTargetNodes?.(id) ?? [];
          if (targetNodes.length > 0) {
            targetNodes.forEach((targetNode) => {
              if (targetNode) {
                updateNodeData?.(targetNode.id, {
                  value: inputValue,
                });
              }
            });
          }
        }
      } catch (error) {
        console.error("Error in filter operation:", error);
      }
      
      setTimeout(() => setIsFiltering(false), 500);
    }
  }, [inputValue, id, data.operator, data.filterValue, data.valueType, getTargetNodes, updateNodeData]);

  return (
    <div
      style={{border: `2px solid ${selected ? filterColor.from : "white"}`}}
      className={`
        shadow-lg rounded-lg bg-white border-2 
        transition-all duration-200 ease-in-out
        hover:shadow-xl transform hover:-translate-y-1
        min-w-[220px]
      `}
    >
      {/* Header */}
      <div
        className="text-white px-4 py-2 rounded-t-lg 
                    flex items-center justify-between"
        style={{
          background: `linear-gradient(to right, ${filterColor.from}, ${filterColor.to})`
        }}
      >
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5" />
          <span className="font-semibold truncate">
            {data.label || "Filter"}
          </span>
        </div>
        <Activity
          className={`w-4 h-4 transition-all duration-200
          ${isActive || isFiltering ? "text-green-300 scale-125" : "text-white scale-100"}`}
        />
      </div>

      {/* Body */}
      <div className="px-4 py-3 bg-gray-50">
        <div className="space-y-2">
          {/* Condition */}
              <ConditionExpression currentValue={inputValue} condition={data.operator} payload={data.filterValue} />

          {/* Input Value */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">Input:</span>
            <div
              className={`
              px-3 py-1 rounded-full text-sm font-medium
              ${inputValue !== null ? "bg-indigo-100 text-indigo-800" : "bg-gray-100 text-gray-600"}
              ${isActive ? "animate-pulse" : ""}
            `}
            >
              {inputValue !== null ? inputValue : "Waiting..."}
            </div>
          </div>
          
          {/* Output Value */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">Output:</span>
            <div
              className={`
              px-3 py-1 rounded-full text-sm font-medium
              ${outputValue !== null ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-600"}
              ${isFiltering ? "animate-pulse" : ""}
            `}
            >
              {outputValue !== null ? outputValue : "No data passed"}
            </div>
          </div>
        </div>
      </div>

      {/* Handles */}
      <Handle
        type="target"
        position={Position.Top}
        id="target"
        style={{
          top: -4,
          backgroundColor: filterColor.from
        }}
        className="react-flow__handle-target"
        isConnectable={isConnectable}
      />

      <Handle
        type="source"
        position={Position.Bottom}
        id="source"
        style={{
          bottom: -4,
          backgroundColor: filterColor.from
        }}
        className="react-flow__handle-source"
        isConnectable={isConnectable}
      />
    </div>
  );
};

export default memo(FilterNode); 