import { Handle, type NodeProps, Position } from "@xyflow/react";
import { Condition, Operator, type ConditionNode } from "./types";
import { useRef } from "react";

const ConditionNode = ({ data, id }: NodeProps<ConditionNode>) => {
  const operatorRef = useRef<HTMLSelectElement>(null); // Ref for the operator dropdown
  const thresholdRef = useRef<HTMLInputElement>(null); // Ref for the threshold input
  const firstCondition = data.if[0];

  let operatorKey = Object.keys(firstCondition)[0] as keyof Condition;

  console.log("operator", firstCondition[operatorKey]?.[1]);

  const handleConditionChange = () => {
    if (operatorRef.current && thresholdRef.current) {
      // Update the node's condition dynamically
      const selectedOperator = operatorRef.current.value as Operator;
      const thresholdValue = thresholdRef.current.value;

      if (firstCondition[operatorKey]) {
        firstCondition[operatorKey][1] = thresholdValue;
      }

      operatorKey = selectedOperator;

      alert(
        `Operator: ${operatorKey}, Threshold: ${firstCondition[operatorKey]?.[1]}`
      );
    }
  };

  return (
    <div style={{ textAlign: "start" }} className="react-flow__node-default">
      <ul style={{ listStyleType: "none" }}>
        <li>Id: {id}</li>
        <li>
          <span>Condition:</span>
          <select
            ref={operatorRef}
            defaultValue={data.operator as Operator}
            onChange={handleConditionChange}
            className="ml-2 border rounded px-1"
          >
            <option value=">=">{">="}</option>
            <option value="<=">{"<="}</option>
            <option value=">">{">"}</option>
            <option value="<">{"<"}</option>
            <option value="==">{"=="}</option>
            <option value="!=">{"!="}</option>
          </select>
          <input
            ref={thresholdRef}
            type="number"
            defaultValue={firstCondition[operatorKey]?.[1]}
            onBlur={handleConditionChange}
            className="ml-2 border rounded px-1 w-16"
          />
        </li>
      </ul>

      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default ConditionNode;
