import { NodeProps } from "@xyflow/react";
import { AppNode, SensorsDeviceNode } from "../../nodes/types";
import { RefObject, useRef } from "react";

type TProps = {
  data: Partial<AppNode> & NodeProps<SensorsDeviceNode>["data"];
  handleUpdate: (data: Partial<AppNode>) => void;
};

const SensorDetails = (props: TProps) => {
  const { handleUpdate, data } = props;
  const inputRef = useRef<HTMLInputElement>(null);
  const inputTopicRef = useRef<HTMLInputElement>(null);

  const updateData = (
    key: string,
    ref: RefObject<HTMLInputElement | null>
  ): Partial<AppNode> => {
    return Object.assign(props.data, { [key]: ref.current?.value });
  };

  return (
    <div>
      <div className="flex flex-row gap-1">
        <strong> Label: </strong>
        <input
          ref={inputRef}
          className="w-full"
          defaultValue={data.label}
          onBlur={() => handleUpdate(updateData("label", inputRef))}
        />
      </div>
      <h2>
        <strong>Value:</strong> {data.value || "Idle"}
      </h2>
      <div className=" flex flex-row  gap-1 ">
        <strong> Topic(publish): </strong>
        <input
          ref={inputTopicRef}
          className="w-full"
          defaultValue={data.topic}
          onBlur={() => handleUpdate(updateData("topic", inputTopicRef))}
        />{" "}
      </div>
    </div>
  );
};

export default SensorDetails;
