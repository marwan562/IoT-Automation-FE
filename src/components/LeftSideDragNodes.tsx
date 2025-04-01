import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";

type TProps = {
  onDragStart: (event: React.DragEvent, type: string) => void;
  saveAutomation: () => void;
};

const LeftSideDragNodes = ({ onDragStart, saveAutomation }: TProps) => {
  const [open, setOpen] = useState(true);

  return (
    <div
      style={{ width: open ? "0px" : "calc(1/4 * 100%)" }}
      className="   relative transform transition-all duration-300 bg-gray-100 p-4 border-r border-gray-300"
    >
      <button
        className="absolute  cursor-pointer hover:bg-gray-200 transform transition-all duration-200 -right-3 bg-gray-300 p-2 rounded-md"
        onClick={() => setOpen(!open)}
      >
        {!open ? <ArrowLeft /> : <ArrowRight />}
      </button>
      {!open && (
        <>
          <h2 className="text-lg font-bold mb-4">Nodes</h2>
          <div
            className="p-2 bg-blue-200 rounded-md mb-2 cursor-pointer"
            draggable
            onDragStart={(event) => onDragStart(event, "sensor")}
          >
            Sensor Node
          </div>
          <div
            className="p-2 bg-green-200 rounded-md mb-2 cursor-pointer"
            draggable
            onDragStart={(event) => onDragStart(event, "condition")}
          >
            Condition Node
          </div>
          <div
            className="p-2 bg-red-200 rounded-md mb-2 cursor-pointer"
            draggable
            onDragStart={(event) => onDragStart(event, "actuator")}
          >
            Actuator Node
          </div>
          <button
            onClick={saveAutomation}
            className="mt-4 p-2 bg-blue-500 text-white rounded-md w-full"
          >
            Save Automation
          </button>
        </>
      )}
    </div>
  );
};

export default LeftSideDragNodes;
