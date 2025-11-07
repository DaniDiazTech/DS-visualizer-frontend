import { RunCodeResponse, Snapshot } from '../types/snapshots';

// Get API URL from environment or use default
const getApiUrl = (): string => {
  try {
    // @ts-ignore - Vite provides import.meta.env
    return import.meta.env?.VITE_API_URL || 'http://localhost:8000';
  } catch {
    return 'http://localhost:8000';
  }
};

const API_BASE_URL = getApiUrl();

/**
 * Backend snapshot format (from FastAPI)
 */
interface BackendSnapshot {
  timestamp: number;
  structure_type: string;
  structure_id?: string;
  elements: (number | string)[];
  metadata?: Record<string, any>;
  operation?: string;
  operation_details?: Record<string, any>;
}

/**
 * Backend execution result format
 */
interface BackendExecutionResult {
  status: string;
  snapshots?: BackendSnapshot[];
  stdout?: string;
  stderr?: string;
  error?: string;
  execution_time?: number;
}

/**
 * Transforms backend snapshot format to frontend format
 */
function transformSnapshot(backendSnapshot: BackendSnapshot, step: number): Snapshot {
  const structureType = backendSnapshot.structure_type;
  
  // Create the appropriate data structure based on type
  let dataStructure: Snapshot['dataStructure'];
  
  if (structureType === 'stack') {
    dataStructure = {
      type: 'stack',
      elements: backendSnapshot.elements,
      top: backendSnapshot.elements.length > 0 ? backendSnapshot.elements.length - 1 : undefined,
    };
  } else if (structureType === 'queue') {
    dataStructure = {
      type: 'queue',
      elements: backendSnapshot.elements,
      front: backendSnapshot.metadata?.front,
      rear: backendSnapshot.metadata?.rear,
    };
  } else if (structureType === 'tree') {
    dataStructure = {
      type: 'tree',
      nodes: backendSnapshot.metadata?.nodes || [],
      root: backendSnapshot.metadata?.root,
    };
  } else if (structureType === 'array') {
    dataStructure = {
      type: 'array',
      elements: backendSnapshot.elements,
      indices: backendSnapshot.metadata?.indices,
    };
  } else {
    // Default to stack if unknown type
    dataStructure = {
      type: 'stack',
      elements: backendSnapshot.elements,
      top: backendSnapshot.elements.length > 0 ? backendSnapshot.elements.length - 1 : undefined,
    };
  }
  
  // Use description from operation_details if available, otherwise use operation type
  const operationDisplay = backendSnapshot.operation_details?.description 
    || backendSnapshot.operation 
    || 'unknown';
  
  return {
    step,
    operation: operationDisplay,  // Display full operation like "push(10)" instead of just "push"
    dataStructure,
    metadata: {
      timestamp: backendSnapshot.timestamp,
      description: backendSnapshot.operation_details?.description,
    },
  };
}

/**
 * Sends code to the backend /run endpoint
 */
export async function runCode(
  code: string, 
  language: 'cpp' | 'python' = 'cpp',
  structureType: 'stack' | 'queue' | 'tree' | 'array' = 'stack'
): Promise<RunCodeResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/run`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        code,
        language,
        structure_type: structureType,
        timeout: 5,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ detail: `HTTP error! status: ${response.status}` }));
      throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
    }

    const data: BackendExecutionResult = await response.json();
    
    // Transform backend snapshots to frontend format
    const transformedSnapshots: Snapshot[] = data.snapshots?.map((snapshot, index) => 
      transformSnapshot(snapshot, index + 1)
    ) || [];

    return {
      status: data.status as 'success' | 'compile_error' | 'runtime_error' | 'timeout',
      snapshots: transformedSnapshots,
      stdout: data.stdout,
      stderr: data.stderr,
      error: data.error,
    };
  } catch (error) {
    console.error('Error running code:', error);
    return {
      status: 'runtime_error',
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}

/**
 * Gets the problem template from the backend
 */
export async function getProblemTemplate(): Promise<string> {
  try {
    const response = await fetch(`${API_BASE_URL}/get_problem`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.template || '';
  } catch (error) {
    console.error('Error fetching template:', error);
    return '';
  }
}

