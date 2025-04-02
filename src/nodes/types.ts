import type { Node, BuiltInNode } from "@xyflow/react";
import { ReactNode } from "react";

export type Operator = ">=" | "<=" | "==" | ">" | "<"; // Extendable list of operators

export type Condition = {
  [key in string]?: [Variable, string]; // Operator maps to a tuple
};

type Variable = {
  var: string;
};

interface TSensorLabel {
  label: string;
  topic: string;
  value: ReactNode;
  [key: string]: unknown;
}

interface TConditionLabel {
  label: string;
  operator: Operator;
  value: string;
  if: Condition[];
  [key: string]: unknown;
}

interface TActuatorLabel {
  label: string;
  topic: string;
  status: string;
  [key: string]: unknown;
}

export type PositionLoggerNode = Node<{ label: string }, "position-logger">;
export type DeviceLoggerNode = Node<{ label: string }, "device-logger">;
export type SensorsDeviceNode = Node<TSensorLabel, "sensor">;
export type ConditionNode = Node<TConditionLabel, "condition">;
export type ActuatorNode = Node<TActuatorLabel, "actuator">;

export type CustomNode =
  | PositionLoggerNode
  | DeviceLoggerNode
  | SensorsDeviceNode
  | ConditionNode
  | ActuatorNode;

export type AppNode = BuiltInNode | CustomNode;

// general types

export type Operations = "text" | "number";
