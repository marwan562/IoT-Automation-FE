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
  [key: string]: unknown;
}

interface TConditionLabel<T> {
  label: string;
  operator: Operator;
  value: T; // this value come from the sensor or others connected nodes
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
export type ConditionNode = Node<TConditionLabel<ValuesSensor>, "condition">;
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
