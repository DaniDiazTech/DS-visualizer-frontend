import { Code2, Menu } from 'lucide-react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export function Navbar({ onNavigate, currentPage }: NavbarProps) {
  return (
    <nav className="w-full glass-strong border-b border-[#2d2d2d] px-4 lg:px-6 h-14 flex items-center justify-between">
      {/* Logo and Title */}
      <button 
        onClick={() => onNavigate('home')}
        className="flex items-center gap-2 hover:opacity-80 transition-opacity"
      >
        <Code2 className="w-6 h-6 text-[#007acc]" />
        <span className="text-[#d4d4d4]">DS Visualizer</span>
      </button>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-6">
        <button
          onClick={() => onNavigate('problems')}
          className={`transition-colors ${
            currentPage === 'problems'
              ? 'text-[#007acc]'
              : 'text-[#9d9d9d] hover:text-[#d4d4d4]'
          }`}
        >
          Problems
        </button>
        <button
          onClick={() => onNavigate('about')}
          className={`transition-colors ${
            currentPage === 'about'
              ? 'text-[#007acc]'
              : 'text-[#9d9d9d] hover:text-[#d4d4d4]'
          }`}
        >
          About
        </button>
      </div>

      {/* Mobile Menu */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon"
              className="text-[#d4d4d4] hover:bg-[#2d2d2d]"
            >
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent 
            side="right" 
            className="glass-strong border-l border-[#2d2d2d] text-[#d4d4d4]"
          >
            <div className="flex flex-col gap-6 mt-8">
              <button
                onClick={() => onNavigate('problems')}
                className={`text-left transition-colors ${
                  currentPage === 'problems'
                    ? 'text-[#007acc]'
                    : 'text-[#9d9d9d] hover:text-[#d4d4d4]'
                }`}
              >
                Problems
              </button>
              <button
                onClick={() => onNavigate('about')}
                className={`text-left transition-colors ${
                  currentPage === 'about'
                    ? 'text-[#007acc]'
                    : 'text-[#9d9d9d] hover:text-[#d4d4d4]'
                }`}
              >
                About
              </button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
