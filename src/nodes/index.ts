import SensorsDeviceNode from "./SensorsDeviceNode";
import ActuatorNode from "./ActuatorNode";
import ConditionNode from "./ConditionNode";
import FilterNode from "./FilterNode";
import DateTimeNode from "./DateTimeNode";
import DebuggerNode from "./DebuggerNode";
import TimeoutNode from "./TimeoutNode";
import { PositionLoggerNode } from "./PositionLoggerNode";
import DeviceLoggerNode from "./DeviceLoggerNode";
import AIAnalysisNode from "./AIAnalysisNode";
import type { NodeTypes } from "@xyflow/react";

export const nodeTypes = {
  "position-logger": PositionLoggerNode,
  "device-logger": DeviceLoggerNode,
  "sensor": SensorsDeviceNode,
  actuator: ActuatorNode,
  condition: ConditionNode,
  filter: FilterNode,
  dateTime: DateTimeNode,
  debugger: DebuggerNode,
  timeout: TimeoutNode,
  "ai-analysis": AIAnalysisNode,
} satisfies NodeTypes;
