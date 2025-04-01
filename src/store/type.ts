import {
  type Edge,
  type Node,
  type OnNodesChange,
  type OnEdgesChange,
  type OnConnect,
} from "@xyflow/react";
import { TContextMenu } from "../types";

export type AppNode = Node;

export type AppState = {
    contextMenu: TContextMenu | null;
    setContextMenu: (menu: TContextMenu | null) => void;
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
    ref: React.RefObject<HTMLDivElement | null>,
  ) => void;
  deleteNode: (nodeId: string) => void;
  duplicateNode: (nodeId: string) => void;
  onDrop: (
    event: React.DragEvent<HTMLDivElement>,
    ref: React.RefObject<HTMLDivElement | null>
  ) => void;
};
