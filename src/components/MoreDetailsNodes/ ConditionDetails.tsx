import { NodeProps } from "@xyflow/react";
import {
  AppNode,
  ConditionNode,
  Operations,
  Operator,
} from "../../nodes/types";
import { ChangeEvent, FocusEvent, useEffect, useState } from "react";
import { operations, operators } from "../../constant";

type TProps = {
  data: Partial<AppNode> & NodeProps<ConditionNode>["data"];
  handleUpdate: (data: Partial<NodeProps<ConditionNode>["data"]>) => void;
};

const convert_operations: Record<Operations, (value: any) => any> = {
  number: Number,
  text: String,
};

const ConditionDetails = (props: TProps) => {
  const { data, handleUpdate } = props;
  const firstCondition =
    (data.if as Record<string, any>[] | undefined)?.[0] ?? {};
  const operator = data.operator as Operator;

  const [convertOperation, setConvertOperation] =
    useState<Operations>("number");
  const [payload, setPayload] = useState<string | number>(
    firstCondition[operator as Operator]?.[1] ?? ""
  );

  const handleConvertOperation = (e: ChangeEvent<HTMLSelectElement>) => {
    const operation = e.target.value as Operations;

    const updatedCondition = {
      ...firstCondition,
      [operator]: [
        firstCondition[operator][0],
        convert_operations[operation](firstCondition[operator][1]),
      ],
    };

    setConvertOperation(operation);
    handleUpdate({
      if: [updatedCondition],
    });
  };

  const handleChangePayload = (e: FocusEvent<HTMLInputElement>) => {
    const payload = e.target.value;
    firstCondition[operator][1] = payload;

    handleUpdate({ if: [firstCondition] });
  };

  const handleSelectOperator = (e: ChangeEvent<HTMLSelectElement>) => {
    const selectedOperator = e.target.value as Operator;
    firstCondition[selectedOperator] = firstCondition[operator];
    delete firstCondition[operator];

    handleUpdate({
      if: [firstCondition],
      operator: selectedOperator,
    });
  };

  console.log("operation", typeof payload);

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

      console.log("type", type);

      setPayload(value); // Set the initial threshold value
    }
  }, [data.operator, firstCondition]);

  return (
    <div>
      <div className=" flex flex-row items-center gap-1">
        <span>Type Operations:</span>
        <select
          value={convertOperation}
          onChange={handleConvertOperation}
          className="ml-2 border rounded px-1"
        >
          {operations.map((op) => (
            <option key={op} value={op}>
              {op}
            </option>
          ))}
        </select>
      </div>
      <div className=" flex flex-row items-center gap-1">
        <span>Payload:</span>
        <input
          type={convertOperation}
          defaultValue={payload}
          onBlur={handleChangePayload}
          className="ml-2 border rounded px-1 w-16"
        />
      </div>
      <div className=" flex flex-row items-center gap-1">
        <span>Condition:</span>
        <select
          defaultValue={data.operator as Operator}
          onChange={handleSelectOperator}
          className="ml-2 border rounded px-1"
        >
          {operators.map((op) => (
            <option key={op} defaultValue={op}>
              {op}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default ConditionDetails;
