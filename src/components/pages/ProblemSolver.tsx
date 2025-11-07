import { useState, useEffect, useRef } from 'react';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '../ui/resizable';
import { ProblemHeader } from '../ProblemHeader';
import { CodeEditor } from '../CodeEditor';
import { VisualizationCanvas } from '../visualizers/VisualizationCanvas';
import { ControlPanel } from '../ControlPanel';
import { Button } from '../ui/button';
import { Play, Loader2 } from 'lucide-react';
import { runCode } from '../../services/api';
import { Snapshot, AnimationState, RunCodeResponse } from '../../types/snapshots';

const initialCode = `st.push(10);
st.push(20);
st.push(30);
st.peek();
st.pop();
st.push(40);`;

const problemData = {
  title: "Stack Usage",
  description: `Use the common stack operations below:
  
- \`st.push(value)\`: Add an element to the top of the stack
- \`st.pop()\`: Remove and return the top element
- \`st.peek()\`: Return the top element without removing it

The visualization will show the stack state after each operation.`
};

export function ProblemSolver() {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [snapshots, setSnapshots] = useState<Snapshot[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [animationState, setAnimationState] = useState<AnimationState>({
    currentStep: 0,
    isPlaying: false,
    speed: 500, // milliseconds per step
    totalSteps: 0,
  });
  const playIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Handle auto-play animation
  useEffect(() => {
    if (animationState.isPlaying && animationState.currentStep < animationState.totalSteps - 1) {
      playIntervalRef.current = setInterval(() => {
        setAnimationState(prev => {
          if (prev.currentStep < prev.totalSteps - 1) {
            return { ...prev, currentStep: prev.currentStep + 1 };
          } else {
            return { ...prev, isPlaying: false };
          }
        });
      }, animationState.speed);
    } else {
      if (playIntervalRef.current) {
        clearInterval(playIntervalRef.current);
        playIntervalRef.current = null;
      }
    }

    return () => {
      if (playIntervalRef.current) {
        clearInterval(playIntervalRef.current);
      }
    };
  }, [animationState.isPlaying, animationState.currentStep, animationState.totalSteps, animationState.speed]);

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput('Running code...\n');
    setSnapshots([]);
    setAnimationState(prev => ({ ...prev, currentStep: 0, isPlaying: false, totalSteps: 0 }));

    try {
      const response: RunCodeResponse = await runCode(code, 'cpp', 'stack');
      
      if (response.status === 'success') {
        // Use snapshots from backend (already transformed by API service)
        const parsedSnapshots = response.snapshots || [];

        setSnapshots(parsedSnapshots);
        setAnimationState(prev => ({
          ...prev,
          totalSteps: parsedSnapshots.length,
          currentStep: 0,
        }));
        setOutput(response.stdout || 'Code executed successfully!');
      } else {
        setOutput(`Error: ${response.error || response.stderr || 'Unknown error'}`);
        setSnapshots([]);
      }
    } catch (error: any) {
      setOutput(`Error: ${error.message}`);
      setSnapshots([]);
    } finally {
      setIsRunning(false);
    }
  };


  const handlePlay = () => {
    setAnimationState(prev => ({ ...prev, isPlaying: true }));
  };

  const handlePause = () => {
    setAnimationState(prev => ({ ...prev, isPlaying: false }));
  };

  const handleStepForward = () => {
    setAnimationState(prev => ({
      ...prev,
      currentStep: Math.min(prev.currentStep + 1, prev.totalSteps - 1),
      isPlaying: false,
    }));
  };

  const handleStepBackward = () => {
    setAnimationState(prev => ({
      ...prev,
      currentStep: Math.max(prev.currentStep - 1, 0),
      isPlaying: false,
    }));
  };

  const handleReset = () => {
    setAnimationState(prev => ({ ...prev, currentStep: 0, isPlaying: false }));
  };

  const handleSpeedChange = (speed: number) => {
    setAnimationState(prev => ({ ...prev, speed }));
  };

  const currentSnapshot = snapshots[animationState.currentStep] || null;

  return (
    <div className="h-full w-full overflow-hidden flex flex-col">
      <ResizablePanelGroup direction="horizontal" className="flex-1">
        {/* Left Panel: Code Editor */}
        <ResizablePanel defaultSize={50} minSize={30}>
          <div className="h-full flex flex-col">
            <ProblemHeader 
              title={problemData.title}
              description={problemData.description}
            />
            <div className="flex-1 overflow-hidden">
              <CodeEditor 
                code={code}
                onChange={setCode}
                language="cpp"
              />
            </div>
            {/* Run Button */}
            <div className="border-t border-[#2d2d2d] px-6 py-4">
              <Button 
                onClick={handleRunCode}
                disabled={isRunning}
                className="bg-[#0e639c] hover:bg-[#1177bb] text-white w-full"
              >
                {isRunning ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Running...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Run Code
                  </>
                )}
              </Button>
            </div>
          </div>
        </ResizablePanel>
        
        <ResizableHandle className="w-1 bg-[#2d2d2d] hover:bg-[#007acc] transition-colors" />
        
        {/* Right Panel: Visualization */}
        <ResizablePanel defaultSize={50} minSize={30}>
          <div className="h-full flex flex-col bg-[#1e1e1e]">
            {/* Visualization Canvas */}
            <div className="flex-1 overflow-hidden">
              <VisualizationCanvas 
                currentSnapshot={currentSnapshot}
                currentStep={animationState.currentStep}
              />
            </div>

            {/* Control Panel */}
            <ControlPanel
              animationState={animationState}
              onPlay={handlePlay}
              onPause={handlePause}
              onStepForward={handleStepForward}
              onStepBackward={handleStepBackward}
              onReset={handleReset}
              onSpeedChange={handleSpeedChange}
            />

            {/* Output Box */}
            <div className="border-t border-[#2d2d2d] p-4 h-32 overflow-auto">
              <div className="text-[#cccccc] mb-2 text-sm font-semibold">Output:</div>
              <pre className="text-[#9d9d9d] whitespace-pre-wrap break-words text-sm">
                {output || 'No output yet'}
              </pre>
            </div>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
