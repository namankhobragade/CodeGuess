"use client";

import { languages } from "@/lib/languages";
import { ClipboardCopy } from "lucide-react";
import { Button } from "./ui/button";
import { useToast } from "@/hooks/use-toast";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface CodeSnippetProps {
  code: string;
  language: string;
}

export function CodeSnippet({ code, language }: CodeSnippetProps) {
  const { toast } = useToast();
  const LanguageIcon = languages.find(l => l.value === language)?.icon || (() => null);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    toast({
        title: "Copied to clipboard!",
        description: "The code snippet has been copied."
    });
  };

  return (
    <div className="relative group rounded-lg border bg-gray-900 text-gray-50 dark:bg-gray-900/80 font-code">
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-700">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <LanguageIcon className="h-5 w-5" />
          <span>{languages.find(l => l.value === language)?.name || language}</span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="text-gray-400 hover:bg-gray-700 hover:text-white opacity-50 group-hover:opacity-100 transition-opacity"
          onClick={copyToClipboard}
        >
          <ClipboardCopy className="h-4 w-4" />
        </Button>
      </div>
      <SyntaxHighlighter
        language={language}
        style={vscDarkPlus}
        customStyle={{
          margin: 0,
          padding: "1rem",
          background: "transparent",
          borderRadius: "0 0 0.5rem 0.5rem",
          whiteSpace: "pre-wrap",
          wordBreak: "break-all",
        }}
        codeTagProps={{
            className: "text-sm",
        }}
      >
        {String(code).trim()}
      </SyntaxHighlighter>
    </div>
  );
}
