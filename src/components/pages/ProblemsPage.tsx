import { Code2, Lock, CheckCircle2 } from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';

interface Problem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  status: 'active' | 'locked' | 'completed';
  description: string;
}

const problems: Problem[] = [
  {
    id: 'stack-implementation',
    title: 'Stack Usage',
    difficulty: 'Easy',
    category: 'Stack',
    status: 'active',
    description: 'Use basic stack operations: push, pop, and peek'
  },
  {
    id: 'queue-implementation',
    title: 'Queue Implementation',
    difficulty: 'Easy',
    category: 'Queue',
    status: 'locked',
    description: 'Implement basic queue operations: enqueue, dequeue, and front'
  },
  {
    id: 'binary-search-tree',
    title: 'Binary Search Tree',
    difficulty: 'Medium',
    category: 'Tree',
    status: 'locked',
    description: 'Implement BST operations: insert, search, and delete'
  },
  {
    id: 'linked-list',
    title: 'Linked List Operations',
    difficulty: 'Medium',
    category: 'Linked List',
    status: 'locked',
    description: 'Implement linked list operations: insert, delete, and reverse'
  },
  {
    id: 'graph-traversal',
    title: 'Graph Traversal',
    difficulty: 'Hard',
    category: 'Graph',
    status: 'locked',
    description: 'Implement BFS and DFS traversal algorithms'
  },
  {
    id: 'heap-operations',
    title: 'Min/Max Heap',
    difficulty: 'Hard',
    category: 'Heap',
    status: 'locked',
    description: 'Implement heap operations: insert, extract, and heapify'
  }
];

const difficultyColors = {
  Easy: 'bg-green-500/10 text-green-400 border-green-500/20',
  Medium: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  Hard: 'bg-red-500/10 text-red-400 border-red-500/20'
};

interface ProblemsPageProps {
  onNavigate: (page: string, problemId?: string) => void;
}

export function ProblemsPage({ onNavigate }: ProblemsPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a1a2e] to-[#16213e] p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-[#d4d4d4] mb-3">Data Structure Problems</h1>
          <p className="text-[#9d9d9d]">
            Master data structures through interactive visualization and hands-on practice
          </p>
        </div>

        {/* Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((problem) => (
            <Card
              key={problem.id}
              className={`glass p-6 transition-all duration-300 cursor-pointer ${
                problem.status === 'active'
                  ? 'hover:scale-105 hover:shadow-xl hover:shadow-[#007acc]/20'
                  : 'opacity-60 cursor-not-allowed'
              }`}
              onClick={() => {
                if (problem.status === 'active') {
                  onNavigate('problem', problem.id);
                }
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className={`p-2 rounded-lg ${
                    problem.status === 'active' 
                      ? 'bg-[#007acc]/20' 
                      : 'bg-gray-600/20'
                  }`}>
                    {problem.status === 'locked' ? (
                      <Lock className="w-5 h-5 text-gray-400" />
                    ) : problem.status === 'completed' ? (
                      <CheckCircle2 className="w-5 h-5 text-green-400" />
                    ) : (
                      <Code2 className="w-5 h-5 text-[#007acc]" />
                    )}
                  </div>
                </div>
                <Badge className={difficultyColors[problem.difficulty]}>
                  {problem.difficulty}
                </Badge>
              </div>

              <h3 className="text-[#d4d4d4] mb-2">{problem.title}</h3>
              <p className="text-[#9d9d9d] mb-4">{problem.description}</p>

              <div className="flex items-center justify-between">
                <Badge variant="outline" className="glass-light text-[#9d9d9d]">
                  {problem.category}
                </Badge>
                {problem.status === 'locked' && (
                  <span className="text-[#6a6a6a]">Coming Soon</span>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
