import { Code2, Github, Linkedin, Mail, Heart } from 'lucide-react';
import { Card } from '../ui/card';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a1a2e] to-[#16213e] p-6 md:p-12 flex items-center justify-center">
      <div className="max-w-4xl w-full">
        {/* Main Card */}
        <Card className="glass-strong p-8 md:p-12 rounded-2xl">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-24 h-24 mb-6 rounded-full glass-light">
              <Code2 className="w-12 h-12 text-[#007acc]" />
            </div>
            <h1 className="text-[#d4d4d4] mb-4">About DS Visualizer</h1>
            <div className="h-1 w-24 bg-gradient-to-r from-[#007acc] to-[#00d4ff] mx-auto rounded-full mb-6"></div>
          </div>

          {/* Description */}
          <div className="mb-12 space-y-4">
            <p className="text-[#d4d4d4] text-center">
              DS Visualizer is an interactive learning platform designed to help developers
              master data structures through hands-on coding and real-time visualization.
            </p>
            <p className="text-[#9d9d9d] text-center">
              By combining a powerful code editor with dynamic D3.js visualizations, 
              learners can see exactly how their implementations affect data structure operations,
              making abstract concepts tangible and easier to understand.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="glass-light p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-[#007acc]/20 flex items-center justify-center mx-auto mb-4">
                <Code2 className="w-6 h-6 text-[#007acc]" />
              </div>
              <h3 className="text-[#d4d4d4] mb-2">Interactive Editor</h3>
              <p className="text-[#9d9d9d]">
                Write code with Monaco editor featuring syntax highlighting
              </p>
            </Card>

            <Card className="glass-light p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-[#007acc]/20 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-[#007acc]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
                </svg>
              </div>
              <h3 className="text-[#d4d4d4] mb-2">Real-time Visualization</h3>
              <p className="text-[#9d9d9d]">
                See your data structures come alive with D3.js
              </p>
            </Card>

            <Card className="glass-light p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-[#007acc]/20 flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-[#007acc]" />
              </div>
              <h3 className="text-[#d4d4d4] mb-2">Learn by Doing</h3>
              <p className="text-[#9d9d9d]">
                Practice with real problems and instant feedback
              </p>
            </Card>
          </div>

          {/* Signature Section */}
          <div className="border-t border-[#2d2d2d] pt-8">
            <div className="glass rounded-xl p-8">
              <div className="text-center mb-6">
                <p className="text-[#9d9d9d] mb-2">Created with passion by</p>
                <h2 className="text-[#d4d4d4] bg-gradient-to-r from-[#007acc] to-[#00d4ff] bg-clip-text text-transparent">
                  DaniDiazTech
                </h2>
              </div>

              {/* Social Links */}
              <div className="flex items-center justify-center gap-4">
                <a
                  href="https://github.com/danidiaztech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-light p-3 rounded-full hover:bg-[#007acc]/20 transition-all duration-300 hover:scale-110"
                >
                  <Github className="w-5 h-5 text-[#d4d4d4]" />
                </a>
                <a
                  href="https://linkedin.com/in/danidiaztech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-light p-3 rounded-full hover:bg-[#007acc]/20 transition-all duration-300 hover:scale-110"
                >
                  <Linkedin className="w-5 h-5 text-[#d4d4d4]" />
                </a>
                <a
                  href="mailto:contact@danidiaztech.com"
                  className="glass-light p-3 rounded-full hover:bg-[#007acc]/20 transition-all duration-300 hover:scale-110"
                >
                  <Mail className="w-5 h-5 text-[#d4d4d4]" />
                </a>
              </div>
            </div>
          </div>

          {/* Back Button */}
          <div className="text-center mt-8">
            <button
              onClick={() => onNavigate('home')}
              className="glass px-6 py-3 rounded-lg text-[#007acc] hover:bg-[#007acc]/20 transition-all duration-300"
            >
              Back to Home
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
