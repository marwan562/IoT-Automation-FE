import type { NodeTypes } from "@xyflow/react";

import { PositionLoggerNode } from "./PositionLoggerNode";
import DeviceLoggerNode from "./DeviceLoggerNode";
import SensorsDeviceNode from "./SensorsDeviceNode";
import ConditionNode from "./ConditionNode";
import ActuatorNode from "./ActuatorNode";

export const nodeTypes = {
  "position-logger": PositionLoggerNode,
  "device-logger": DeviceLoggerNode,
  "sensor": SensorsDeviceNode,
  "condition": ConditionNode,
  "actuator": ActuatorNode,
  
} satisfies NodeTypes;
