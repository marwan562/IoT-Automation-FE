import {
  type Edge,
  type Node,
  type OnNodesChange,
  type OnEdgesChange,
  type OnConnect,
} from "@xyflow/react";
import { TContextMenu } from "../types";

type AppNode = Node;

export type AppState = {
  contextMenu: TContextMenu | null;
  setContextMenu: (menu: TContextMenu | null) => void;
  nodeDetails: AppNode | null;
  onMoreDetails: (nodeId: string) => void;
  nodes: AppNode[];
  edges: Edge[];
  onNodesChange: OnNodesChange<AppNode>;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  setNodes: (nodes: AppNode[]) => void;
  setEdges: (edges: Edge[]) => void;
  onNodeContextMenu: (
    event: React.MouseEvent,
    node: Node,
    ref: React.RefObject<HTMLDivElement | null>
  ) => void;
  deleteNode: (nodeId: string) => void;
  duplicateNode: (nodeId: string) => void;
  onDrop: (
    event: React.DragEvent<HTMLDivElement>,
    ref: React.RefObject<HTMLDivElement | null>
  ) => void;
  clearAutomation: () => void;
  closeMoreDetails: () => void;
  updateNodeData: (id: string, data: Partial<AppNode>) => void;
};
