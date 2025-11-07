import Editor from '@monaco-editor/react';
import { useEffect, useRef } from 'react';

interface CodeEditorProps {
  code: string;
  onChange: (value: string) => void;
  language?: 'cpp' | 'python' | 'javascript';
}

export function CodeEditor({ code, onChange, language = 'cpp' }: CodeEditorProps) {
  const editorRef = useRef<any>(null);
  const monacoRef = useRef<any>(null);

  const handleEditorDidMount = (editor: any, monaco: any) => {
    editorRef.current = editor;
    monacoRef.current = monaco;
    
    // Set up read-only ranges
    updateReadOnlyRanges(editor, monaco, language);
  };

  const updateReadOnlyRanges = (editor: any, monaco: any, lang: string) => {
    const model = editor.getModel();
    if (!model) return;

    const lines = model.getLinesContent();
    const readOnlyRanges: any[] = [];
    let inEditableZone = false;
    let editableStart = -1;

    const commentPrefix = lang === 'python' ? '#' : '//';
    const studentCodeMarker = `${commentPrefix} student code`;
    const studentCodeEndMarker = `${commentPrefix} student code above`;

    lines.forEach((line: string, index: number) => {
      const lineNumber = index + 1;
      const trimmed = line.trim();
      
      if (trimmed === studentCodeMarker || trimmed.startsWith(studentCodeMarker)) {
        inEditableZone = true;
        editableStart = lineNumber;
        // Make the marker line itself read-only
        readOnlyRanges.push({
          startLineNumber: lineNumber,
          startColumn: 1,
          endLineNumber: lineNumber,
          endColumn: line.length + 1,
        });
      } else if (trimmed === studentCodeEndMarker || trimmed.startsWith(studentCodeEndMarker)) {
        inEditableZone = false;
        // Make the marker line itself read-only
        readOnlyRanges.push({
          startLineNumber: lineNumber,
          startColumn: 1,
          endLineNumber: lineNumber,
          endColumn: line.length + 1,
        });
      } else if (!inEditableZone) {
        // Make non-editable lines read-only
        readOnlyRanges.push({
          startLineNumber: lineNumber,
          startColumn: 1,
          endLineNumber: lineNumber,
          endColumn: line.length + 1,
        });
      }
    });

    // Apply decorations to show read-only zones
    editor.deltaDecorations(
      [],
      readOnlyRanges.map((range: any) => ({
        range: new monaco.Range(
          range.startLineNumber,
          range.startColumn,
          range.endLineNumber,
          range.endColumn
        ),
        options: {
          isWholeLine: true,
          className: 'read-only-line',
          glyphMarginClassName: 'read-only-glyph',
        },
      }))
    );
  };

  const handleEditorChange = (value: string | undefined) => {
    if (value !== undefined) {
      onChange(value);
    }
  };

  return (
    <div className="h-full w-full">
      <style>{`
        .read-only-line {
          opacity: 0.7;
        }
      `}</style>
      <Editor
        height="100%"
        defaultLanguage={language === 'cpp' ? 'cpp' : language === 'python' ? 'python' : 'javascript'}
        language={language === 'cpp' ? 'cpp' : language === 'python' ? 'python' : 'javascript'}
        value={code}
        onChange={handleEditorChange}
        onMount={handleEditorDidMount}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          lineNumbers: 'on',
          roundedSelection: false,
          scrollBeyondLastLine: false,
          readOnly: false,
          automaticLayout: true,
          tabSize: 2,
          fontFamily: "'Monaco', 'Menlo', 'Consolas', monospace",
          padding: { top: 16, bottom: 16 },
        }}
      />
    </div>
  );
}
