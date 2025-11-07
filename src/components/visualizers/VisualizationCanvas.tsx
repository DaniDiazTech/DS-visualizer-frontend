import { Snapshot, StackSnapshot } from '../../types/snapshots';
import { StackVisualizer } from './StackVisualizer';

interface VisualizationCanvasProps {
  currentSnapshot: Snapshot | null;
  currentStep: number;
}

export function VisualizationCanvas({ currentSnapshot, currentStep }: VisualizationCanvasProps) {
  if (!currentSnapshot) {
    return (
      <div className="h-full w-full flex items-center justify-center text-[#6a6a6a] bg-[#1e1e1e]">
        <div className="text-center">
          <p className="text-lg mb-2">No visualization available</p>
          <p className="text-sm">Run your code to see the data structure evolve</p>
        </div>
      </div>
    );
  }

  const { dataStructure, operation } = currentSnapshot;

  // Route to appropriate visualizer based on data structure type
  switch (dataStructure.type) {
    case 'stack':
      return (
        <StackVisualizer
          snapshot={dataStructure as StackSnapshot}
          currentStep={currentStep}
          operation={operation}
        />
      );
    case 'queue':
      // TODO: Implement QueueVisualizer
      return (
        <div className="h-full w-full flex items-center justify-center text-[#6a6a6a]">
          Queue visualizer coming soon
        </div>
      );
    case 'tree':
      // TODO: Implement TreeVisualizer
      return (
        <div className="h-full w-full flex items-center justify-center text-[#6a6a6a]">
          Tree visualizer coming soon
        </div>
      );
    case 'array':
      // TODO: Implement ArrayVisualizer
      return (
        <div className="h-full w-full flex items-center justify-center text-[#6a6a6a]">
          Array visualizer coming soon
        </div>
      );
    default:
      return (
        <div className="h-full w-full flex items-center justify-center text-[#6a6a6a]">
          Unknown data structure type
        </div>
      );
  }
}

