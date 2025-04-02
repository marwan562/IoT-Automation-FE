import React from "react";
import { TContextMenu } from "../types";

interface ContextMenuProps extends TContextMenu {
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  onClose: () => void;
  onMoreDetails: (id: string) => void;
}

const ContextMenu: React.FC<ContextMenuProps> = ({
  id,
  onDelete,
  onDuplicate,
  onClose,
  onMoreDetails,
  top,
  left,
  right,
  bottom,
}) => {
  if (top === false && bottom === false) return null;
  if (left === false && right === false) return null;

  const positionStyle = {
    top: top !== false ? `${top}px` : undefined,
    left: left !== false ? `${left}px` : undefined,
    right: right !== false ? `${right}px` : undefined,
    bottom: bottom !== false ? `${bottom}px` : undefined,
  };

  return (
    <div
      className="absolute bg-white border border-gray-300 rounded-lg shadow-lg p-4 z-50 min-w-[150px]"
      style={positionStyle}
      onClick={(e) => e.stopPropagation()}
    >
      <p className="mb-2 font-bold text-gray-600">Node Actions</p>
      <button
        className="block cursor-pointer w-full text-left px-3 py-2 mb-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm text-gray-700 transition-colors"
        onClick={() => onDelete(id)}
      >
        Delete Node
      </button>
      <button
        className="block cursor-pointer w-full text-left px-3 py-2 mb-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm text-gray-700 transition-colors"
        onClick={() => onDuplicate(id)}
      >
        Duplicate Node
      </button>
      <button
        className="block cursor-pointer w-full text-left px-3 py-2 mb-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm text-gray-700 transition-colors"
        onClick={() => onMoreDetails(id)}
      >
        More Details
      </button>
      <button
        className="block cursor-pointer w-full text-left px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm text-gray-700 transition-colors"
        onClick={onClose}
      >
        Close
      </button>
    </div>
  );
};

export default ContextMenu;
