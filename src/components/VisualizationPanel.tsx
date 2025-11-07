import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Button } from './ui/button';
import { Play } from 'lucide-react';

interface VisualizationPanelProps {
  onRun: () => void;
  stackSnapshots: any[];
  output: string;
}

export function VisualizationPanel({ onRun, stackSnapshots, output }: VisualizationPanelProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!svgRef.current || stackSnapshots.length === 0) return;

    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Clear previous visualization
    d3.select(svgRef.current).selectAll('*').remove();

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height);

    const snapshotWidth = Math.min(120, width / (stackSnapshots.length + 1));
    const boxHeight = 40;
    const boxWidth = 80;
    const margin = { top: 40, right: 20, bottom: 40, left: 20 };

    // Create a group for each snapshot
    stackSnapshots.forEach((snapshot, snapshotIndex) => {
      const x = margin.left + snapshotIndex * snapshotWidth + snapshotWidth / 2;
      const maxStackHeight = Math.max(...stackSnapshots.map(s => s.stack.length));
      
      const group = svg.append('g')
        .attr('transform', `translate(${x}, ${margin.top})`);

      // Draw stack boxes
      snapshot.stack.forEach((value: number, index: number) => {
        const y = height - margin.bottom - (index + 1) * (boxHeight + 5);
        
        const box = group.append('g')
          .attr('transform', `translate(${-boxWidth / 2}, ${y})`);

        box.append('rect')
          .attr('width', boxWidth)
          .attr('height', boxHeight)
          .attr('fill', '#007acc')
          .attr('stroke', '#3794ff')
          .attr('stroke-width', 2)
          .attr('rx', 4)
          .style('opacity', 0)
          .transition()
          .duration(500)
          .delay(snapshotIndex * 200)
          .style('opacity', 1);

        box.append('text')
          .attr('x', boxWidth / 2)
          .attr('y', boxHeight / 2)
          .attr('text-anchor', 'middle')
          .attr('dominant-baseline', 'middle')
          .attr('fill', '#ffffff')
          .text(value)
          .style('opacity', 0)
          .transition()
          .duration(500)
          .delay(snapshotIndex * 200)
          .style('opacity', 1);
      });

      // Add step label
      group.append('text')
        .attr('x', 0)
        .attr('y', -20)
        .attr('text-anchor', 'middle')
        .attr('fill', '#9d9d9d')
        .text(`Step ${snapshot.step}`)
        .style('opacity', 0)
        .transition()
        .duration(500)
        .delay(snapshotIndex * 200)
        .style('opacity', 1);

      // Add operation label
      group.append('text')
        .attr('x', 0)
        .attr('y', height - margin.bottom - margin.top + 20)
        .attr('text-anchor', 'middle')
        .attr('fill', '#ce9178')
        .text(snapshot.operation)
        .style('opacity', 0)
        .transition()
        .duration(500)
        .delay(snapshotIndex * 200)
        .style('opacity', 1);
    });

  }, [stackSnapshots]);

  return (
    <div className="h-full flex flex-col bg-[#1e1e1e]">
      {/* Header with Run button */}
      <div className="border-b border-[#2d2d2d] glass px-6 py-4">
        <Button 
          onClick={onRun}
          className="bg-[#0e639c] hover:bg-[#1177bb] text-white"
        >
          <Play className="w-4 h-4 mr-2" />
          Run Code
        </Button>
      </div>

      {/* Visualization Area */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-hidden p-4 bg-[#1e1e1e]"
      >
        {stackSnapshots.length === 0 ? (
          <div className="h-full flex items-center justify-center text-[#6a6a6a]">
            <p>Click "Run Code" to see stack visualization</p>
          </div>
        ) : (
          <svg ref={svgRef} className="w-full h-full" />
        )}
      </div>

      {/* Output Box */}
      <div className="border-t border-[#2d2d2d] glass p-4 h-40 overflow-auto">
        <div className="text-[#cccccc] mb-2">Output:</div>
        <pre className="text-[#9d9d9d] whitespace-pre-wrap break-words">
          {output || 'No output yet'}
        </pre>
      </div>
    </div>
  );
}
