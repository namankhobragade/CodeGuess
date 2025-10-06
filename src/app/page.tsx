"use client";

import * as React from 'react';
import Link from 'next/link';
import { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { languages, popularLanguages } from '@/lib/languages';
import { Code, Gamepad2, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Home() {
  const [selectedLanguage, setSelectedLanguage] = useState<string>('');
  const [difficulty, setDifficulty] = useState<string>('Easy');
  const [showAllLanguages, setShowAllLanguages] = useState(false);

  const handleLanguageSelect = (lang: string) => {
    setSelectedLanguage(lang);
    setShowAllLanguages(false); // Close dropdown on selection
  };
  
  const allLanguages = languages.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="container mx-auto p-4 sm:p-6 md:p-8 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
      <Card className="w-full max-w-2xl shadow-2xl">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center gap-4 mb-4">
             <Gamepad2 className="h-10 w-10 text-primary" />
             <h1 className="text-4xl sm:text-5xl font-bold font-headline tracking-tight">
              CodeGuess
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Test your coding knowledge by guessing the output of AI-generated code!
          </p>
        </CardHeader>
        <CardContent className="space-y-8 pt-2">
          <div className="space-y-4">
            <h2 className="flex items-center gap-2 text-xl font-semibold font-headline">
              <Code className="h-6 w-6 text-primary" />
              1. Choose your Language
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {popularLanguages.map((lang) => (
                <Button
                  key={lang.value}
                  variant={selectedLanguage === lang.value ? 'default' : 'outline'}
                  className={cn(
                    "w-full justify-start transition-all duration-200",
                    selectedLanguage === lang.value && "ring-2 ring-primary ring-offset-2"
                  )}
                  onClick={() => handleLanguageSelect(lang.value)}
                >
                  <lang.icon className="h-5 w-5 mr-2" />
                  {lang.name}
                </Button>
              ))}
            </div>
             <Select onValueChange={handleLanguageSelect} value={selectedLanguage}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Or select from all languages..." />
                </SelectTrigger>
                <SelectContent>
                  {allLanguages.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                       <div className="flex items-center">
                        <lang.icon className="h-5 w-5 mr-2" />
                        {lang.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
          </div>

          <div className="space-y-4">
            <h2 className="flex items-center gap-2 text-xl font-semibold font-headline">
              <Layers className="h-6 w-6 text-primary" />
              2. Select Difficulty
            </h2>
            <Tabs value={difficulty} onValueChange={setDifficulty} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="Easy">Easy</TabsTrigger>
                <TabsTrigger value="Medium">Medium</TabsTrigger>
                <TabsTrigger value="Hard">Hard</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="pt-4">
            <Link href={`/play?lang=${selectedLanguage}&difficulty=${difficulty}`} passHref>
              <Button
                size="lg"
                className="w-full font-bold text-lg"
                disabled={!selectedLanguage}
              >
                Start Game
              </Button>
            </Link>
            {!selectedLanguage && (
              <p className="text-center text-sm text-muted-foreground mt-2">
                Please select a language to start.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
