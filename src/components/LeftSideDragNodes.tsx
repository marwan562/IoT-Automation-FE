import {
  ArrowLeft,
  ArrowRight,
  ThermometerSun,
  Split,
  Power,
  Trash2,
  Workflow,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useStoreDialog } from "../store";
import { useShallow } from "zustand/shallow";
import { SelectorDialog } from "../store/type";

type TProps = {
  onDragStart: (event: React.DragEvent, type: string) => void;
};

const selectorDialog: SelectorDialog = (state) => ({
  dialog: state.dialog,
  setDialog: state.setDialog,
  clearAutomation: state.clearAutomation,
  saveAutomation: state.saveAutomation,
});

const LeftSideDragNodes = ({ onDragStart }: TProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const { saveAutomation, clearAutomation } = useStoreDialog(
    useShallow(selectorDialog)
  );

  const nodeTypes = [
    {
      type: "sensor",
      label: "Sensor Node",
      icon: ThermometerSun,
      color: "blue",
      description: "Collects data from sensors",
    },
    {
      type: "condition",
      label: "Condition Node",
      icon: Split,
      color: "purple",
      description: "Evaluates conditions",
    },
    {
      type: "actuator",
      label: "Actuator Node",
      icon: Power,
      color: "orange",
      description: "Controls actuators",
    },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(true);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`
        h-screen relative transform transition-all duration-300
        ${open ? "w-5" : "w-72"}
        bg-white shadow-lg
      `}
    >
      {/* Toggle Button */}
      <button
        className={`
          absolute z-10 -right-3 top-6
          p-1.5 rounded-full shadow-md
          ${
            open
              ? "bg-blue-500 hover:bg-blue-600"
              : "bg-gray-700 hover:bg-gray-800"
          }
          text-white transition-all duration-200
        `}
        onClick={() => setOpen(!open)}
      >
        {!open ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
      </button>

      {/* Sidebar Content */}
      {!open && (
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-gray-800">Nodes</h2>
            <p className="text-sm text-gray-500">
              Drag and drop to create flows
            </p>
          </div>

          {/* Draggable Nodes */}
          <div className="space-y-3">
            {nodeTypes.map((node) => (
              <div
                key={node.type}
                draggable
                onDragStart={(event) => onDragStart(event, node.type)}
                className={`
                  group relative p-3 rounded-lg cursor-grab
                  border-2 border-${node.color}-200
                  hover:border-${node.color}-400
                  bg-gradient-to-r from-${node.color}-50 to-white
                  transition-all duration-200 hover:shadow-md
                `}
              >
                <div className="flex items-center gap-3">
                  <node.icon className={`w-5 h-5 text-${node.color}-500`} />
                  <div>
                    <p className="font-medium text-gray-700">{node.label}</p>
                    <p className="text-xs text-gray-500">{node.description}</p>
                  </div>
                </div>

                {/* Drag Handle Indicator */}
                <div
                  className={`
                  absolute inset-y-0 right-2 flex items-center
                  opacity-0 group-hover:opacity-100 transition-opacity
                `}
                >
                  <div className="w-1.5 h-8 rounded-full bg-gray-300" />
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-4 border-t border-gray-200">
            <button
              onClick={saveAutomation}
              className={`
                cursor-pointer
                flex items-center justify-center gap-2 w-full
                px-4 py-2 rounded-lg
                bg-blue-500 hover:bg-blue-600
                text-white font-medium transition-colors
              `}
            >
              <Workflow size={18} />
              Save Automation
            </button>

            <button
              onClick={clearAutomation}
              className={`
                cursor-pointer
                flex items-center justify-center gap-2 w-full
                px-4 py-2 rounded-lg
                bg-red-100 hover:bg-red-200
                text-red-600 font-medium transition-colors
              `}
            >
              <Trash2 size={18} />
              Clear Automation
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeftSideDragNodes;
