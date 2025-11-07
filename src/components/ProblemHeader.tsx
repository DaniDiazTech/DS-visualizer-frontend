import ReactMarkdown from 'react-markdown';

interface ProblemHeaderProps {
  title: string;
  description: string;
}

export function ProblemHeader({ title, description }: ProblemHeaderProps) {
  return (
    <div className="border-b border-[#2d2d2d] glass px-6 py-4">
      <h1 className="text-[#d4d4d4] mb-2">{title}</h1>
      <div className="text-[#9d9d9d] prose prose-invert prose-sm max-w-none">
        <ReactMarkdown
          components={{
            p: ({ children }) => <p className="mb-2">{children}</p>,
            ul: ({ children }) => <ul className="list-disc ml-5 mb-2">{children}</ul>,
            strong: ({ children }) => <strong className="text-[#d4d4d4]">{children}</strong>,
            code: ({ children }) => (
              <code className="bg-[#1e1e1e] px-1.5 py-0.5 rounded text-[#ce9178]">
                {children}
              </code>
            ),
          }}
        >
          {description}
        </ReactMarkdown>
      </div>
    </div>
  );
}
