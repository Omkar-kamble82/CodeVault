import React, { useEffect, useRef } from 'react';
import Prism from 'prismjs';

// Import PrismJS languages
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-go';

// Import Tomorrow Night theme stylesheet
import 'prismjs/themes/prism-tomorrow.css';

interface CodeBlockProps {
  code: string;
  language: 'python' | 'javascript' | 'typescript' | 'cpp' | 'java' | 'go';
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ code, language }) => {
  const codeRef = useRef<HTMLElement>(null);

  // Map our language type to PrismJS classes
  const mapLanguageClass = (lang: string) => {
    switch (lang) {
      case 'python':
        return 'language-python';
      case 'javascript':
        return 'language-javascript';
      case 'typescript':
        return 'language-typescript';
      case 'cpp':
        return 'language-cpp';
      case 'java':
        return 'language-java';
      case 'go':
        return 'language-go';
      default:
        return 'language-javascript';
    }
  };

  useEffect(() => {
    if (codeRef.current) {
      Prism.highlightElement(codeRef.current);
    }
  }, [code, language]);

  return (
    <div className="relative rounded-md overflow-hidden bg-[#1a1a22] border border-[#333340] group">
      {/* Code Header bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#121214] border-b border-[#333340] text-gray-400 font-mono text-[10px] tracking-wider select-none">
        <span>SOURCE: {language.toUpperCase()}</span>
        <button
          onClick={() => {
            navigator.clipboard.writeText(code);
            alert('Code copied to clipboard');
          }}
          className="text-gray-400 hover:text-accent transition-colors bg-transparent border-0 cursor-pointer"
          title="Copy Code"
        >
          COPY
        </button>
      </div>

      <pre className="!bg-[#1a1a22] !text-[#f8f8f2] !m-0 !p-4 overflow-auto max-h-[450px] font-mono text-sm leading-relaxed scrollbar-thin">
        <code ref={codeRef} className={`${mapLanguageClass(language)}`}>
          {code}
        </code>
      </pre>
    </div>
  );
};
