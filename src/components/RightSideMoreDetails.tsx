import { createElement, JSX, useEffect, useRef } from "react";
import { AppNode } from "../nodes/types";
import SensorDetails from "./MoreDetailsNodes/SensorDetails";
import useStore from "../store";
import { useShallow } from "zustand/shallow";
import { AppState } from "../store/type";
import ConditionDetails from "./MoreDetailsNodes/ ConditionDetails";
import ActuatorDetails from "./MoreDetailsNodes/ActuatorDetails";

type TProps = {
  id: string;
  type?: AppNode["type"] | string;
  data: Record<string, any>;
};

const selector = (state: AppState) => ({
  closeMoreDetails: state.closeMoreDetails,
  updateNodeData: state.updateNodeData,
});

const detailsNodeByType: Record<
  Exclude<AppNode["type"], undefined> | string,
  JSX.ElementType
> = {
  sensor: SensorDetails,
  condition: ConditionDetails,
  actuator: ActuatorDetails,
};

function RightSideMoreDetails({ id, type, data }: TProps) {
  const { closeMoreDetails, updateNodeData } = useStore(useShallow(selector));
  const ref = useRef<HTMLDivElement>(null);

  const handleUpdate = (updatedData: Partial<AppNode>) => {
    updateNodeData(id, updatedData);
  };

  const renderDetailsNode = createElement(
    detailsNodeByType[type as Exclude<AppNode["type"], undefined>],
    {
      data, // Use current node data instead of prop data
      handleUpdate,
    }
  );

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        closeMoreDetails();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [closeMoreDetails]);

  return (
    <div
      ref={ref}
      className="absolute right-0 w-1/4 bg-gray-200 p-4 border-l border-gray-300"
    >
      <h2 className="text-lg font-bold mb-2">More Details</h2>
      <p>Full Control in Node.</p>
      <div className="mt-4 space-y-1.5">
        <h1>ID: {id}</h1>
        <h2>Type Node: {type || "Unknown"}</h2>
        {renderDetailsNode}
      </div>
    </div>
  );
}

export default RightSideMoreDetails;
