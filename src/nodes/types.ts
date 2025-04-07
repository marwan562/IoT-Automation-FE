import type { Node, BuiltInNode } from "@xyflow/react";
import { Operator } from "../types";

export type Condition = {
  [key in string]?: [Variable, string];
};

type Variable = {
  var: string;
};

export type ValuesSensor = string | number;

interface TSensorLabel {
  label: string;
  topic: string;
  value: ValuesSensor;
  width?: number;
  height?: number;
  [key: string]: unknown;
}

interface TConditionLabel<T> {
  label: string;
  operator: Operator;
  value: T; // this value come from the sensor or others connected nodes
  if: Condition[];
  width?: number;
  height?: number;
  [key: string]: unknown;
}

interface TActuatorLabel {
  label: string;
  topic: string;
  status: string;
  width?: number;
  height?: number;
  [key: string]: unknown;
}

interface TFilterLabel {
  label: string;
  operator: Operator;
  filterValue: ValuesSensor;
  valueType: "number" | "text";
  value?: ValuesSensor; // Optional as it will be set by connected nodes
  width?: number;
  height?: number;
  [key: string]: unknown;
}

interface TDateTimeLabel {
  label: string;
  time: string;
  date: string;
  isActive: boolean;
  repeat: boolean;
  days: string[];
  width?: number;
  height?: number;
  [key: string]: unknown;
}

interface TDebuggerLabel {
  label: string;
  logs: Array<{
    timestamp: string;
    message: string;
    level: "info" | "warning" | "error" | "success";
  }>;
  isActive: boolean;
  width?: number;
  height?: number;
  [key: string]: unknown;
}

interface TTimeoutLabel {
  label: string;
  duration: number;
  isActive: boolean;
  remainingTime: number;
  onTimeout: () => void;
  width?: number;
  height?: number;
  [key: string]: unknown;
}

export type PositionLoggerNode = Node<{ label: string }, "position-logger">;
export type DeviceLoggerNode = Node<{ label: string }, "device-logger">;
export type SensorsDeviceNode = Node<TSensorLabel, "sensor">;
export type ConditionNode = Node<TConditionLabel<ValuesSensor>, "condition">;
export type ActuatorNode = Node<TActuatorLabel, "actuator">;
export type FilterNode = Node<TFilterLabel, "filter">;
export type DateTimeNode = Node<{
  time: string;
  date: string;
  isActive: boolean;
  repeat: boolean;
  days: number[];
  onTrigger: () => void;
}>;
export type DebuggerNode = Node<TDebuggerLabel, "debugger">;
export type TimeoutNode = Node<TTimeoutLabel, "timeout">;

export type CustomNode =
  | PositionLoggerNode
  | DeviceLoggerNode
  | SensorsDeviceNode
  | ConditionNode
  | ActuatorNode
  | FilterNode
  | DateTimeNode
  | DebuggerNode
  | TimeoutNode;

export type AppNode = BuiltInNode | CustomNode;

// general types

export type Operations = "text" | "number";
