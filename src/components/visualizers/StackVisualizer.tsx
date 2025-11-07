import { motion, AnimatePresence } from 'framer-motion';
import { StackSnapshot } from '../../types/snapshots';

interface StackVisualizerProps {
  snapshot: StackSnapshot;
  currentStep: number;
  operation: string;
}

export function StackVisualizer({ snapshot, currentStep, operation }: StackVisualizerProps) {
  const { elements } = snapshot;

  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-8">
      {/* Operation Label */}
      <motion.div
        key={`operation-${currentStep}`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="mb-8 text-xl font-semibold text-[#ce9178]"
      >
        {operation}
      </motion.div>

      {/* Stack Container */}
      <div className="relative flex flex-col-reverse items-center gap-2 min-h-[400px]">
        {/* Stack Label */}
        <div className="text-sm text-[#9d9d9d] mb-2">Stack (Top)</div>

        {/* Stack Elements */}
        <AnimatePresence mode="popLayout">
          {elements.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-32 h-16 border-2 border-dashed border-[#4a4a4a] rounded-lg flex items-center justify-center text-[#6a6a6a]"
            >
              Empty
            </motion.div>
          ) : (
            elements.map((element, index) => {
              const isTop = index === elements.length - 1;
              return (
                <div key={`wrapper-${currentStep}-${index}-${element}`} className="relative">
                  <motion.div
                    key={`${currentStep}-${index}-${element}`}
                    layout
                    initial={{ 
                      opacity: 0, 
                      scale: 0.8,
                      y: -50,
                    }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1,
                      y: 0,
                    }}
                    exit={{ 
                      opacity: 0, 
                      scale: 0.8,
                      y: -50,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                      delay: index * 0.1,
                    }}
                    className={`
                      w-32 h-16 rounded-lg flex items-center justify-center
                      font-semibold text-lg
                      ${isTop 
                        ? 'bg-[#007acc] text-white shadow-lg shadow-[#007acc]/50 border-2 border-[#3794ff]' 
                        : 'bg-[#2d2d2d] text-[#d4d4d4] border-2 border-[#3d3d3d]'
                      }
                      transition-all duration-300
                    `}
                  >
                    {element}
                  </motion.div>
                  {isTop && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-[#3794ff] text-white text-xs px-2 py-1 rounded-full whitespace-nowrap z-10"
                    >
                      Top
                    </motion.div>
                  )}
                </div>
              );
            })
          )}
        </AnimatePresence>

        {/* Stack Base */}
        <div className="w-40 h-4 bg-[#4a4a4a] rounded-t-lg mt-4" />
      </div>

      {/* Stack Info */}
      <div className="mt-8 text-sm text-[#9d9d9d]">
        Size: {elements.length}
      </div>
    </div>
  );
}

