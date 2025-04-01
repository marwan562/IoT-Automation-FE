import { Handle, type NodeProps, Position } from "@xyflow/react";
import { Operations, Operator, type ConditionNode } from "./types";
import { useEffect, useRef, useState } from "react";

const operations: Operations[] = ["number", "text"];
const operators = [">=", "<=", "==", ">", "<", "!="];

const convert_operations: Record<Operations, (value: any) => any> = {
  number: Number,
  text: String,
};
const ConditionNode = ({ data, id }: NodeProps<ConditionNode>) => {
  const firstCondition = data.if[0];
  const operator = data.operator as Operator;

  const [convertOperation, setConvertOperation] =
    useState<Operations>("number");
  const [thresholdValue, setThresholdValue] = useState<string | number>(
    firstCondition[operator as Operator]?.[1] ?? ""
  );

  const operationRef = useRef<HTMLSelectElement>(null);
  const operatorRef = useRef<HTMLSelectElement>(null);
  const thresholdRef = useRef<HTMLInputElement>(null);

  const handleConvertOperation = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const selectedOperation = event.target.value as Operations;
    setConvertOperation(selectedOperation);
  };

  const handleConditionChange = () => {
    if (operatorRef.current && thresholdRef.current) {
      const selectedOperator = operatorRef.current.value as Operator;
      const inputValue = thresholdRef.current.value;

      // Update the condition dynamically
      if (firstCondition[operator]) {
        firstCondition[operator][1] =
          convert_operations[convertOperation](inputValue);
        setThresholdValue(firstCondition[operator][1]);
      }

      data.operator = selectedOperator;
      // Update state
    }
  };

  useEffect(() => {
    if (firstCondition[operator]) {
      const value = firstCondition[operator][1];
      const type = typeof value;

      // Dynamically set the convertOperation based on the type of the value
      if (type === "string") {
        setConvertOperation("text");
      } else if (type === "number") {
        setConvertOperation("number");
      }

      setThresholdValue(value); // Set the initial threshold value
    }
  }, [data.operator, firstCondition]);

  return (
    <div style={{ textAlign: "start" }} className="react-flow__node-default">
      <ul style={{ listStyleType: "none" }}>
        <li>Id: {id}</li>
        <li>
          <span>Type Operations:</span>
          <select
            ref={operationRef}
            value={convertOperation} // Use value instead of defaultValue
            onChange={handleConvertOperation}
            className="ml-2 border rounded px-1"
          >
            {operations.map((op) => (
              <option key={op} value={op}>
                {op}
              </option>
            ))}
          </select>
          <span>Condition:</span>
          <select
            ref={operatorRef}
            defaultValue={data.operator as Operator}
            onChange={handleConditionChange}
            className="ml-2 border rounded px-1"
          >
            {operators.map((op) => (
              <option key={op} value={op}>
                {op}
              </option>
            ))}
          </select>
          <input
            ref={thresholdRef}
            type={convertOperation} // Dynamically set the input type
            value={thresholdValue} // Use value instead of defaultValue
            onChange={(e) => setThresholdValue(e.target.value)} // Update state on change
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
