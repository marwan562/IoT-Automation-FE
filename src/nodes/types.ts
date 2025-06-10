import type { Node, BuiltInNode } from "@xyflow/react";
import { Operator } from "../types";

export type NodeTypes =
  | "sensor"
  | "condition"
  | "filter"
  | "actuator"
  | "dateTime"
  | "debugger"
  | "timeout"
  | "ai-analysis";

interface NodeType {
  sourceNode?: TSensorLabel;
  width?: number;
  height?: number;
  [key: string]: unknown;
}

export type Condition = {
  [key in string]?: [Variable, string];
};

type Variable = {
  var: string;
};

export type ValuesSensor = string | number;

interface TSensorLabel extends NodeType {
  label: string;
  topic: string;
  value: ValuesSensor;
}

interface TConditionLabel<T> extends NodeType {
  label: string;
  operator: Operator;
  value: T; // this value come from the sensor or others connected nodes
  if: Condition[];
  outputTruePath: T;
  outputFalsePath: T;
}

export interface TActuatorLabel extends NodeType {
  label: string;
  topic: string;
  status: string;
}

interface TFilterLabel extends NodeType {
  label: string;
  operator: Operator;
  filterValue: ValuesSensor;
  valueType: "number" | "text";
  value?: ValuesSensor; // Optional as it will be set by connected nodes
}

export interface TDateTimeLabel extends NodeType {
  label?: string;
  time: string;
  date: string;
  isActive: boolean;
  repeat: boolean;
  activeDays: number[];
  onTrigger?: () => void;
}

export interface LogEntry extends NodeType {
  message: string;
  level: "info" | "warning" | "error";
  timestamp: string;
}

export interface TDebuggerLabel<T> extends NodeType {
  label: string;
  isActive: boolean;
  logLevel: "info" | "warning" | "error";
  autoScroll: boolean;
  logs: LogEntry[];
  value: T;
  onTrigger?: (data: any) => void;
}

interface TTimeoutLabel extends NodeType {
  label: string;
  duration: number;
  isActive: boolean;
  remainingTime: number;
  onTimeout: () => void;
}

// New AI Analysis node type
export interface TAIAnalysisLabel extends NodeType {
  label: string;
  value?: ValuesSensor; // Input value from connected node
  instruction: string; // User provided instructions for the analysis
  result: string; // The analysis result
  isProcessing: boolean; // Flag for when analysis is running
  error?: string; // Error message if analysis fails
}

export type PositionLoggerNode = Node<{ label: string }, "position-logger">;
export type DeviceLoggerNode = Node<{ label: string }, "device-logger">;
export type SensorsDeviceNode = Node<TSensorLabel, "sensor">;
export type ConditionNode = Node<TConditionLabel<ValuesSensor>, "condition">;
export type ActuatorNode = Node<TActuatorLabel, "actuator">;
export type FilterNode = Node<TFilterLabel, "filter">;
export type DebuggerNode = Node<TDebuggerLabel<ValuesSensor>, "debugger">;
export type DateTimeNode = Node<TDateTimeLabel, "dateTime">;
export type TimeoutNode = Node<TTimeoutLabel, "timeout">;
export type AIAnalysisNode = Node<TAIAnalysisLabel, "ai-analysis">; // New node type

export type CustomNode =
  | PositionLoggerNode
  | DeviceLoggerNode
  | SensorsDeviceNode
  | ConditionNode
  | ActuatorNode
  | FilterNode
  | DateTimeNode
  | TimeoutNode
  | AIAnalysisNode; // Add to CustomNode union type

export type AppNode = BuiltInNode | CustomNode;

// general types

export type Operations = "text" | "number";
