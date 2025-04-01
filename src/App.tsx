import { useCallback, useEffect, useRef, useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  type OnConnect,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { nodeTypes } from "./nodes";
import { edgeTypes } from "./edges";
import ContextMenu from "./components/ContextMenu";
import { TContextMenu } from "./types";
import { Node } from "@xyflow/react";
import axios from "axios";

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState<any>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<any>([]);
  const [menu, setContextMenu] = useState<TContextMenu | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  const onConnect: OnConnect = useCallback(
    (connection) => {
      setEdges((edges) => addEdge(connection, edges));
    },
    [edges]
  );

  const onNodeContextMenu = useCallback(
    (event: React.MouseEvent, node: Node) => {
      event.preventDefault();
      const pane = ref.current
        ? (ref.current as HTMLElement).getBoundingClientRect()
        : { width: 0, height: 0 };

      setContextMenu({
        id: node.id,
        top: event.clientY < pane.height - 200 ? event.clientY : false,
        left: event.clientX < pane.width - 200 ? event.clientX : false,
        right:
          event.clientX >= pane.width - 200
            ? pane.width - event.clientX
            : false,
        bottom:
          event.clientY >= pane.height - 200
            ? pane.height - event.clientY
            : false,
      });
    },
    [setContextMenu]
  );

  const onPaneClick = useCallback(() => setContextMenu(null), [setContextMenu]);

  const saveAutomation = async () => {
    const automationData = { nodes, edges };
    const checkAutomation = await axios.post(
      "http://localhost:5000/api/automations",
      automationData
    );
    alert("Automation Saved!");
    console.log(checkAutomation.data);
  };

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const reactFlowBounds = ref.current?.getBoundingClientRect();
      const type = event.dataTransfer.getData("application/reactflow");
      const position = {
        x: reactFlowBounds ? event.clientX - reactFlowBounds.left : 0,
        y: reactFlowBounds ? event.clientY - reactFlowBounds.top : 0,
      };

      const newNode = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data:
          type === "condition"
            ? {
                label: "Condition Node",
                if: [
                  {
                    "==": [
                      {
                        var: "payload",
                      },
                      0,
                    ],
                  },
                ], // Example structure
                operator: "==",
              }
            : { label: `${type} Node` }, // Default for other node types
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [setNodes]
  );

  const deleteNode = useCallback(
    (id: string) => {
      setNodes((nodes) => nodes.filter((node) => node.id !== id));
      setEdges((edges) =>
        edges.filter((edge) => edge.source !== id && edge.target !== id)
      );
      setContextMenu(null); // Close the context menu
    },
    [setNodes, setEdges]
  );

  const duplicateNode = useCallback(
    (id: string) => {
      setNodes((nodes) => {
        const nodeToDuplicate = nodes.find((node) => node.id === id);
        if (!nodeToDuplicate) return nodes;

        const newNode = {
          ...nodeToDuplicate,
          id: `${id}-duplicate`, // Create a new unique ID
          data: {
            ...nodeToDuplicate.data,
            label: `${nodeToDuplicate.data.label}`, // Update the label
          },
          // Duplicate the node's position with a slight offset
          // to avoid overlap with the original node
          position: {
            x: nodeToDuplicate.position.x + 100, // Offset the position slightly
            y: nodeToDuplicate.position.y + 100,
          },
        };

        return [...nodes, newNode];
      });
      setContextMenu(null); // Close the context menu
    },
    [setNodes]
  );

  const onDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  };
  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080/"); // ✅ Connect to WebSocket

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (
        data.nodes &&
        data.edges &&
        data.nodes.length > 0 &&
        data.edges.length > 0
      ) {
        setNodes(data.nodes);
        setEdges(data.edges);
      }
    };

    ws.onclose = () => console.warn("⚠️ WebSocket disconnected");

    return () => ws.close(); // Cleanup WebSocket on unmount
  }, []);
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-1/4 bg-gray-100 p-4 border-r border-gray-300">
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
      </div>

      {/* Main Canvas */}
      <div className="flex-1">
        <ReactFlow
          ref={ref}
          nodes={nodes}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          edges={edges}
          edgeTypes={edgeTypes}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onPaneClick={onPaneClick}
          onNodeContextMenu={onNodeContextMenu}
          onDrop={onDrop}
          onDragOver={onDragOver}
          fitView
        >
          <Background />
          <MiniMap />
          <Controls />
          {menu && (
            <ContextMenu
              onDelete={deleteNode}
              onDuplicate={duplicateNode}
              onClose={onPaneClick}
              {...menu}
            />
          )}
        </ReactFlow>
      </div>
    </div>
  );
}
