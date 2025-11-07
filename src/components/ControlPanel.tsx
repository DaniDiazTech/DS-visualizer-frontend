import { Play, Pause, SkipBack, SkipForward, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { AnimationState } from '../types/snapshots';

interface ControlPanelProps {
  animationState: AnimationState;
  onPlay: () => void;
  onPause: () => void;
  onStepForward: () => void;
  onStepBackward: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
}

export function ControlPanel({
  animationState,
  onPlay,
  onPause,
  onStepForward,
  onStepBackward,
  onReset,
  onSpeedChange,
}: ControlPanelProps) {
  const { isPlaying, currentStep, totalSteps, speed } = animationState;

  // Convert speed (ms per step) to a 0-100 scale (inverse: lower ms = higher speed)
  const speedValue = Math.max(0, Math.min(100, 100 - (speed - 100) / 10));
  
  const handleSpeedSliderChange = (value: number[]) => {
    // Convert back from 0-100 scale to ms per step (inverse)
    const newSpeed = 100 + (100 - value[0]) * 10;
    onSpeedChange(Math.max(100, Math.min(2000, newSpeed)));
  };

  return (
    <div className="border-t border-[#2d2d2d] bg-[#1e1e1e] px-6 py-4">
      <div className="flex items-center justify-between gap-6">
        {/* Playback Controls */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={onStepBackward}
            disabled={currentStep === 0}
            className="border-[#2d2d2d] hover:bg-[#2d2d2d] disabled:opacity-50"
          >
            <SkipBack className="w-4 h-4" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={isPlaying ? onPause : onPlay}
            disabled={totalSteps === 0}
            className="border-[#2d2d2d] hover:bg-[#2d2d2d] disabled:opacity-50 w-12 h-12"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5" />
            )}
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={onStepForward}
            disabled={currentStep >= totalSteps - 1}
            className="border-[#2d2d2d] hover:bg-[#2d2d2d] disabled:opacity-50"
          >
            <SkipForward className="w-4 h-4" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={onReset}
            disabled={totalSteps === 0}
            className="border-[#2d2d2d] hover:bg-[#2d2d2d] disabled:opacity-50 ml-2"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-2 text-sm text-[#9d9d9d]">
          <span>
            Step {currentStep + 1} / {totalSteps || 1}
          </span>
        </div>

        {/* Speed Control */}
        <div className="flex items-center gap-4 flex-1 max-w-xs">
          <span className="text-sm text-[#9d9d9d] whitespace-nowrap">Speed:</span>
          <Slider
            value={[speedValue]}
            onValueChange={handleSpeedSliderChange}
            min={0}
            max={100}
            step={1}
            className="flex-1"
            disabled={totalSteps === 0}
          />
          <span className="text-xs text-[#6a6a6a] whitespace-nowrap">
            {speed}ms
          </span>
        </div>
      </div>
    </div>
  );
}

