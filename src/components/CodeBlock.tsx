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
  const langDetails = languages.find(l => l.value === language);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    toast({
        title: "Copied to clipboard!",
        description: "The code snippet has been copied."
    });
  };

  return (
    <div className="relative group rounded-lg border bg-card shadow-sm">
      <div className="flex items-center justify-between px-4 py-2 border-b">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          {langDetails?.icon && <langDetails.icon className="h-5 w-5" />}
          <span>{langDetails?.name || language}</span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:bg-accent hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={copyToClipboard}
        >
          <ClipboardCopy className="h-4 w-4" />
        </Button>
      </div>
      <div className="p-4 bg-[#1e1e1e] rounded-b-lg overflow-x-auto">
        <SyntaxHighlighter
          language={language}
          style={vscDarkPlus}
          customStyle={{
            margin: 0,
            padding: "0",
            background: "transparent",
            whiteSpace: "pre-wrap",
            wordBreak: "break-all",
          }}
          codeTagProps={{
              className: "font-code text-sm",
          }}
        >
          {String(code).trim()}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}
