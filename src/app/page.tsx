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
import { Code, Gamepad2, Layers, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { UserNav } from '@/components/auth/UserNav';

export default function Home() {
  const [selectedLanguage, setSelectedLanguage] = useState<string>('javascript');
  const [difficulty, setDifficulty] = useState<string>('Easy');
  const { user } = useAuth();

  const allLanguages = languages.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="container mx-auto p-4 sm:p-6 md:p-8 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
      <div className="text-center mb-12">
        <h1 className="text-5xl sm:text-7xl font-bold font-headline tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
          CodeGuess
        </h1>
        <p className="text-muted-foreground text-xl mt-4">
          The ultimate challenge for your coding wits.
        </p>
      </div>

      <Card className="w-full max-w-2xl shadow-xl border-t-4 border-primary">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-semibold">Start a New Game</CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <h2 className="flex items-center gap-2 text-lg font-medium">
              <Code className="h-5 w-5 text-primary" />
              1. Choose your Language
            </h2>
             <Select onValueChange={setSelectedLanguage} value={selectedLanguage}>
                <SelectTrigger className="w-full text-base">
                  <SelectValue placeholder="Select a language..." />
                </SelectTrigger>
                <SelectContent>
                  {allLanguages.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                       <div className="flex items-center">
                        <lang.icon className="h-5 w-5 mr-3" />
                        {lang.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
          </div>

          <div className="space-y-4">
            <h2 className="flex items-center gap-2 text-lg font-medium">
              <Layers className="h-5 w-5 text-primary" />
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
            {user ? (
                <Link href={`/play?lang=${selectedLanguage}&difficulty=${difficulty}`} passHref>
                  <Button
                    size="lg"
                    className="w-full font-bold text-lg"
                    disabled={!selectedLanguage}
                  >
                    Start Game
                  </Button>
                </Link>
              ) : (
                <div className="text-center p-4 rounded-lg bg-secondary/50 border border-dashed">
                  <div className="flex justify-center items-center gap-2 text-muted-foreground mb-4">
                    <ShieldCheck className="h-5 w-5" />
                    <p>Please log in to start a game.</p>
                  </div>
                  <UserNav />
                </div>
              )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
