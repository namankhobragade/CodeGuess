"use client";

import { cn } from "@/lib/utils";
import { languages } from "@/lib/languages";
import { ClipboardCopy } from "lucide-react";
import { Button } from "./ui/button";
import { useToast } from "@/hooks/use-toast";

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
    <div className="relative group rounded-lg border bg-gray-900 text-gray-50 dark:bg-gray-900/80">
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
      <pre className="p-4 overflow-x-auto">
        <code className={cn("font-code text-sm", `language-${language}`)}>
          {code}
        </code>
      </pre>
    </div>
  );
}
