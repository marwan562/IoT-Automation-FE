import { useCallback, useEffect, useRef } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  type Node,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { nodeTypes } from "./nodes";
import { edgeTypes } from "./edges";
import ContextMenu from "./components/ContextMenu";
import axios from "axios";
import LeftSideDragNodes from "./components/LeftSideDragNodes";
import RightSideMoreDetails from "./components/RightSideMoreDetails";
import { AppState } from "./store/type";
import { useShallow } from "zustand/shallow";
import useStore from "./store";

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
          fitView
        >
          <Background />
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
        </ReactFlow>
      </div>
      {/* Right Side */}
      {nodeDetails && <RightSideMoreDetails {...nodeDetails} />}
    </div>
  );
}
