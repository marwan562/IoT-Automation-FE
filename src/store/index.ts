import { create } from "zustand";
import { addEdge, applyNodeChanges, applyEdgeChanges } from "@xyflow/react";

import { type AppState } from "./type";

// this is our useStore hook that we can use in our components to get parts of the store and call actions
const useStore = create<AppState>((set, get) => ({
  contextMenu: null,
  setContextMenu: (contextMenu) => {
    set({ contextMenu });
  },
  nodes: [],
  edges: [],
  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },
  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },
  onConnect: (connection) => {
    set({
      edges: addEdge(connection, get().edges),
    });
  },
  setNodes: (nodes) => {
    set({ nodes });
  },
  setEdges: (edges) => {
    set({ edges });
  },
  onNodeContextMenu: (event, node, ref) => {
    event.preventDefault();
    const pane = ref.current
      ? (ref.current as HTMLElement).getBoundingClientRect()
      : { width: 0, height: 0 };

    get().setContextMenu({
      id: node.id,
      top: event.clientY < pane.height - 200 ? event.clientY : false,
      left: event.clientX < pane.width - 200 ? event.clientX : false,
      right:
        event.clientX >= pane.width - 200 ? pane.width - event.clientX : false,
      bottom:
        event.clientY >= pane.height - 200
          ? pane.height - event.clientY
          : false,
    });
  },
  deleteNode: (nodeId) => {
    set((state) => ({
      nodes: state.nodes.filter((node) => node.id !== nodeId),
    }));
    set({ contextMenu: null });
  },
  duplicateNode: (nodeId) => {
    set((state) => {
      const node = state.nodes.find((node) => node.id === nodeId);
      if (!node) return state;
      const newNode = {
        ...node,
        id: `${node.id}-copy`,
        position: {
          x: node.position.x + 100,
          y: node.position.y + 100,
        },
      };
      return {
        nodes: [...state.nodes, newNode],
      };
    });
    set({ contextMenu: null });
  },
  onDrop: (event, ref) => {
    event.preventDefault();
    const reactFlowBounds = ref.current?.getBoundingClientRect();
    const type = event.dataTransfer.getData("application/IoT-Automation");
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
              ],
              operator: "==",
            }
          : { label: `${type} Node` },
    };

    set({ nodes: [...get().nodes, newNode] });
  },
}));

export default useStore;
