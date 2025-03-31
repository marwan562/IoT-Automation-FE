"use client";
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
import axios from "axios";
import "@xyflow/react/dist/style.css";
import ContextMenu from "./components/ContextMenu";

import { nodeTypes } from "./nodes";
import { edgeTypes } from "./edges";
import { SquareDashedMousePointer } from "lucide-react";
import { TContextMenu } from "./types";
import { Node } from "@xyflow/react";

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState<any>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<any>([]);
  const [menu, setContextMenu] = useState<TContextMenu | null>(null);
  const ref = useRef(null);

  const onConnect: OnConnect = useCallback(
    (connection) => {
      setEdges((edges) => addEdge(connection, edges));
    },
    [edges]
  );

  const onNodeContextMenu = useCallback(
    (event: React.MouseEvent, node: Node) => {
      // Prevent the native context menu from showing
      event.preventDefault();

      // Calculate the position of the context menu relative to the viewport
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

  // Close the context menu if it's open whenever the window is clicked.
  const onPaneClick = useCallback(() => setContextMenu(null), [setContextMenu]);

  // Save the automation flow to the backend
  const saveAutomation = async () => {
    const automationData = { nodes, edges };
    const checkAutomation = await axios.post(
      "http://localhost:5000/api/automations",
      automationData
    );
    alert("Automation Saved!");
    console.log(checkAutomation.data);
  };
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
            label: `${nodeToDuplicate.data.label} (Copy)`, // Update the label
          },
          // Duplicate the node's position with a slight offset
          // to avoid overlap with the original node
          position: {
            x: nodeToDuplicate.position.x + 50, // Offset the position slightly
            y: nodeToDuplicate.position.y + 50,
          },
        };

        return [...nodes, newNode];
      });
      setContextMenu(null); // Close the context menu
    },
    [setNodes]
  );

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
    <>
      <div
        className={` p-2 flex justify-center items-center ${
          nodes.length < 0 ? "bg-red-200" : "  "
        }}`}
      >
        <button
          className={`${
            nodes.length === 0 ? "bg-red-300" : "bg-cyan-400"
          } relative flex flex-row gap-2 border-2 py-1 px-2 rounded-md m-2 group  transition-all duration-200 cursor-pointer disabled:cursor-not-allowed hover:border-red-200 disabled:text-red-500`}
          disabled={nodes.length === 0}
          onClick={saveAutomation}
          style={{ marginBottom: 10 }}
        >
          <SquareDashedMousePointer />
          Save Automation
        </button>
      </div>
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
        )}{" "}
      </ReactFlow>
    </>
  );
}
