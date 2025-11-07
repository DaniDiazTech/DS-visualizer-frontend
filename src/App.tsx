import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { ProblemSolver } from './components/pages/ProblemSolver';
import { ProblemsPage } from './components/pages/ProblemsPage';
import { AboutPage } from './components/pages/AboutPage';

type PageType = 'home' | 'problems' | 'about' | 'problem';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [currentProblemId, setCurrentProblemId] = useState<string>('stack-implementation');

  const handleNavigate = (page: string, problemId?: string) => {
    setCurrentPage(page as PageType);
    if (problemId) {
      setCurrentProblemId(problemId);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'problems':
        return <ProblemsPage onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'problem':
      case 'home':
      default:
        return <ProblemSolver />;
    }
  };

  return (
    <div className="h-screen w-full bg-gradient-to-br from-[#0a0a0a] via-[#1a1a2e] to-[#16213e] text-[#d4d4d4] overflow-hidden flex flex-col">
      <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
      <div className="flex-1 overflow-hidden">
        {renderPage()}
      </div>
    </div>
  );
}
