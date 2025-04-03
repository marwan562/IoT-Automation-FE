import { useCallback, useEffect, useRef } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  type Node,
  BackgroundVariant,
} from "@xyflow/react";
import { CustomEdge } from "./components/CustomEdge";
import "./styles/edges.css";
import "@xyflow/react/dist/style.css";
import { nodeTypes } from "./nodes";
import ContextMenu from "./components/ContextMenu";
import axios from "axios";
import LeftSideDragNodes from "./components/LeftSideDragNodes";
import RightSideMoreDetails from "./components/RightSideMoreDetails";
import { AppState } from "./store/type";
import { useShallow } from "zustand/shallow";
import useStore from "./store";
import { AnimatedEdge } from "./components/AnimateEdge";

const edgeTypes = {
  custom: CustomEdge,
  animated: AnimatedEdge,
};

const selector = (state: AppState) => ({
  nodes: state.nodes,
  edges: state.edges,
  onMoreDetails: state.onMoreDetails,
  nodeDetails: state.nodeDetails,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
  setEdges: state.setEdges,
  setNodes: state.setNodes,
  deleteNode: state.deleteNode,
  duplicateNode: state.duplicateNode,
  onNodeContextMenu: state.onNodeContextMenu,
  onDrop: state.onDrop,
  setContextMenu: state.setContextMenu,
  contextMenu: state.contextMenu,
  clearAutomation: state.clearAutomation,
  closeMoreDetails: state.closeMoreDetails,
});

export default function App() {
  const ref = useRef<HTMLDivElement>(null);

  const {
    nodes,
    edges,
    setNodes,
    setEdges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    deleteNode,
    duplicateNode,
    onDrop,
    onNodeContextMenu,
    contextMenu,
    setContextMenu,
    clearAutomation,
    onMoreDetails,
    nodeDetails,
  } = useStore(useShallow(selector));

  const onNodeContextMenuCallback = useCallback(
    (event: React.MouseEvent, node: Node) => {
      onNodeContextMenu(event, node, ref);
    },
    [setContextMenu]
  );

  const onPaneClick = useCallback(() => setContextMenu(null), [setContextMenu]);

  const saveAutomation = async () => {
    const automationData = { nodes, edges };
    try {
      const response = await axios.post(
        "http://localhost:5000/api/automations",
        automationData
      );
      alert("Automation Saved!");
      console.log(response.data);
    } catch (error) {
      console.error("Error saving automation:", error);
    }
  };

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData("application/IoT-Automation", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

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
  }, [setNodes, setEdges]);

  return (
    <div className=" relative flex min-h-0 h-screen">
      {/* Sidebar */}
      <div className=" absolute left-0 z-10 w-fit">
        <LeftSideDragNodes
          clearAutomation={clearAutomation}
          onDragStart={onDragStart}
          saveAutomation={saveAutomation}
        />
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
          onNodeContextMenu={onNodeContextMenuCallback}
          onDrop={(e) => onDrop(e, ref)}
          onDragOver={onDragOver}
          defaultEdgeOptions={{
            type: "custom",
            animated: true,
          }}
          fitView
        >
          <Background variant={BackgroundVariant.Lines} />
          <MiniMap />
          <Controls />
          {contextMenu && (
            <ContextMenu
              onMoreDetails={onMoreDetails}
              onDelete={deleteNode}
              onDuplicate={duplicateNode}
              onClose={onPaneClick}
              {...contextMenu}
            />
          )}
          <svg style={{ position: "absolute", width: 0, height: 0 }}>
            <defs>
              <linearGradient
                id="edge-gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.8" />
              </linearGradient>
            </defs>
          </svg>
        </ReactFlow>
      </div>
      {/* Right Side */}
      {nodeDetails && <RightSideMoreDetails {...nodeDetails} />}
    </div>
  );
}
