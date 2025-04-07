import { Handle, type NodeProps, Position } from "@xyflow/react";
import { Bug, AlertCircle, AlertTriangle, CheckCircle2, Info, Activity } from "lucide-react";
import { memo, useEffect, useRef } from "react";
import { useStoreNode } from "../store";
import { useShallow } from "zustand/shallow";
import { SelectorNode } from "../store/type";
import { nodeColors } from "../utils/edgeStyles";
import { type DebuggerNode } from "./types";

const selectorNode: SelectorNode = (state) => ({
  getSourceNodes: state.getSourceNodes,
  updateNodeData: state.updateNodeData,
});

const DebuggerNode = ({ data, selected, id, isConnectable }: NodeProps<DebuggerNode>) => {
  const { getSourceNodes, updateNodeData } = useStoreNode(useShallow(selectorNode));
  const sourceNodes = getSourceNodes?.(id) ?? [];
  const debuggerColor = nodeColors.debugger;
  const lastValuesRef = useRef<Record<string, any>>({});

  useEffect(() => {
    const newLogs: { timestamp: string; message: string; level: string }[] = [];
    
    sourceNodes.forEach((node) => {
      if (!node?.id || !node?.data?.value) return;
      
      const currentValue = node.data.value;
      const lastValue = lastValuesRef.current[node.id];
      
      // Only log if value has changed
      if (currentValue !== lastValue) {
        const timestamp = new Date().toLocaleTimeString();
        const message = `${node.data.label}: ${currentValue}`;
        newLogs.push({ timestamp, message, level: "info" });
        lastValuesRef.current[node.id] = currentValue;
      }
    });

    if (newLogs.length > 0) {
      updateNodeData?.(id, {
        logs: [
          ...(data.logs || []),
          ...newLogs
        ].slice(-100) // Keep last 100 logs
      });
    }
  }, [sourceNodes, id, updateNodeData]);

  const getLogIcon = (level: string) => {
    switch (level) {
      case "error":
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case "success":
        return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      default:
        return <Info className="w-4 h-4 text-blue-500" />;
    }
  };

  const logStats = (data.logs || []).reduce((acc, log) => {
    acc[log.level] = (acc[log.level] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div
      style={{border: `2px solid ${selected ? debuggerColor.from : "white"}`}}
      className={`
        shadow-lg rounded-lg border-2
        transition-all duration-300 ease-in-out
        hover:shadow-xl transform hover:-translate-y-1
        min-w-[300px]
      `}
    >
      {/* Header */}
      <div
        className="text-white px-4 py-2 rounded-t-lg 
                    flex items-center justify-between"
        style={{
          background: `linear-gradient(to right, ${debuggerColor.from}, ${debuggerColor.to})`
        }}
      >
        <div className="flex items-center gap-2">
          <Bug className="w-5 h-5" />
          <span className="font-semibold">Debugger</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-xs bg-white/20 px-2 py-1 rounded-full">
            {data.logs?.length || 0} logs
          </div>
          {sourceNodes.length > 0 && (
            <div className="text-xs bg-white/20 px-2 py-1 rounded-full flex items-center gap-1">
              <Activity className="w-3 h-3" />
              {sourceNodes.length} sensors
            </div>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="px-4 py-3">
        <div className="space-y-4">
          {/* Log Statistics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Info:</span>
                <span className="font-medium">{logStats.info || 0}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Warnings:</span>
                <span className="font-medium">{logStats.warning || 0}</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Errors:</span>
                <span className="font-medium">{logStats.error || 0}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Success:</span>
                <span className="font-medium">{logStats.success || 0}</span>
              </div>
            </div>
          </div>

          {/* Connected Sensors */}
          {sourceNodes.length > 0 && (
            <div className="mt-2 pt-2 border-t border-gray-200">
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <Activity className="w-4 h-4" />
                <span>Connected Sensors</span>
              </div>
              <div className="space-y-2">
                {sourceNodes.map((node) => (
                  <div key={node?.id} className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{node?.data?.label as string}</span>
                    <span className="font-medium">{node?.data?.value as string}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Log Display */}
          <div className="mt-4 max-h-[200px] overflow-y-auto">
            {(data.logs || []).map((log, index) => (
              <div
                key={index}
                className="flex items-start gap-2 py-2 border-b border-gray-100 last:border-0"
              >
                <div className="mt-1">{getLogIcon(log.level)}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{log.timestamp}</span>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full
                      ${log.level === "error" ? "bg-red-100 text-red-700" :
                        log.level === "warning" ? "bg-yellow-100 text-yellow-700" :
                        log.level === "success" ? "bg-green-100 text-green-700" :
                        "bg-blue-100 text-blue-700"}`}>
                      {log.level}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mt-1">{log.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Handles */}
      <Handle
        type="target"
        position={Position.Top}
        className="react-flow__handle-target"
        style={{ 
          top: -4,
          backgroundColor: debuggerColor.from
        }}
        isConnectable={isConnectable}
      />
    </div>
  );
};

export default memo(DebuggerNode); 