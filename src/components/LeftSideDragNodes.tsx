import {
  ArrowLeft,
  ArrowRight,
  ThermometerSun,
  Split,
  Power,
  Trash2,
  Workflow,
  Filter,
  Clock,
  Bug,
  Timer,
  Brain,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useStoreDialog } from "../store";
import { useShallow } from "zustand/shallow";
import { SelectorDialog } from "../store/type";
import { nodeColors } from "../utils/edgeStyles";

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
  const [open, setOpen] = useState(true);
  const { saveAutomation, clearAutomation } = useStoreDialog(
    useShallow(selectorDialog)
  );

  const nodeTypes = [
    {
      type: "sensor",
      label: "Sensor Node",
      icon: ThermometerSun,
      description: "Collects data from sensors",
    },
    {
      type: "actuator",
      label: "Actuator Node",
      icon: Power,
      description: "Controls actuators",
    },
    {
      type: "condition",
      label: "Condition Node",
      icon: Split,
      description: "Evaluates conditions",
    },
    {
      type: "filter",
      label: "Filter Node",
      icon: Filter,
      description: "Filters data based on criteria",
    },
    {
      type: "dateTime",
      label: "Date & Time Node",
      icon: Clock,
      description: "Triggers based on time and date",
    },
    {
      type: "timeout",
      label: "Timeout Node",
      icon: Timer,
      description: "Triggers after a specified duration",
    },
    {
      type: "debugger",
      label: "Debugger Node",
      icon: Bug,
      description: "Monitors and logs system events",
    },
    {
      type: "ai-analysis",
      label: "AI Analysis Node",
      icon: Brain,
      description: "Analyzes data using AI",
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

  // shourtcut open left side bar with ctrl + e
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key === "e") {
        setOpen(!open);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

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
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="p-6 space-y-1">
            <h2 className="text-xl font-bold text-gray-800">Nodes</h2>
            <p className="text-sm text-gray-500">
              Drag and drop to create flows
            </p>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-6 pb-6">
            {/* Draggable Nodes */}
            <div className="space-y-3">
              {nodeTypes.map((node) => (
                <div
                  key={node.type}
                  draggable
                  onDragStart={(event) => onDragStart(event, node.type)}
                  className={`
                    group relative p-3 rounded-lg cursor-grab
                    border-2 border-gray-200
                    hover:border-gray-400
                    transition-all duration-200 hover:shadow-md
                  `}
                  style={{
                    borderColor:
                      nodeColors[node.type as keyof typeof nodeColors].from,
                    background: `linear-gradient(to left, ${
                      nodeColors[node.type as keyof typeof nodeColors].from
                    }, white`,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <node.icon
                      style={{
                        color:
                          nodeColors[node.type as keyof typeof nodeColors].from,
                      }}
                      className="w-5 h-5"
                    />
                    <div>
                      <p className="font-medium text-black/90">{node.label}</p>
                      <p className="text-xs text-gray-500">
                        {node.description}
                      </p>
                    </div>
                  </div>

                  {/* Drag Handle Indicator */}
                  <div
                    className={`
                    absolute inset-y-0 right-2 flex items-center
                    opacity-0 group-hover:opacity-100 transition-opacity
                  `}
                  >
                    <div className="w-1.5 h-8 rounded-full bg-white/20" />
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4 mt-6 border-t border-gray-200">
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
        </div>
      )}
    </div>
  );
};

export default LeftSideDragNodes;
