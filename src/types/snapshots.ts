/**
 * Snapshot interface for data structure states
 * This matches the backend schema for snapshots
 */
export interface Snapshot {
  step: number;
  operation: string;
  dataStructure: DataStructureSnapshot;
  metadata?: {
    timestamp?: number;
    description?: string;
  };
}

/**
 * Union type for different data structure types
 */
export type DataStructureSnapshot = StackSnapshot | QueueSnapshot | TreeSnapshot | ArraySnapshot;

/**
 * Stack snapshot structure
 */
export interface StackSnapshot {
  type: 'stack';
  elements: (number | string)[];
  top?: number; // Index of top element
}

/**
 * Queue snapshot structure
 */
export interface QueueSnapshot {
  type: 'queue';
  elements: (number | string)[];
  front?: number; // Index of front element
  rear?: number; // Index of rear element
}

/**
 * Tree snapshot structure
 */
export interface TreeSnapshot {
  type: 'tree';
  nodes: TreeNode[];
  root?: number; // ID of root node
}

export interface TreeNode {
  id: number;
  value: number | string;
  children?: number[]; // IDs of child nodes
  parent?: number; // ID of parent node
}

/**
 * Array snapshot structure
 */
export interface ArraySnapshot {
  type: 'array';
  elements: (number | string)[];
  indices?: number[]; // Optional indices array
}

/**
 * Backend API response structure
 */
export interface RunCodeResponse {
  status: 'success' | 'compile_error' | 'runtime_error' | 'timeout';
  snapshots?: Snapshot[];
  stdout?: string;
  stderr?: string;
  error?: string;
}

/**
 * Animation state for visualization
 */
export interface AnimationState {
  currentStep: number;
  isPlaying: boolean;
  speed: number; // milliseconds per step
  totalSteps: number;
}

