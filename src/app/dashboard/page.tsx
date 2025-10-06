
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { languages } from '@/lib/languages';
import { Code, Layers, ArrowRight } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export default function DashboardPage() {
  const [selectedLanguage, setSelectedLanguage] = useState<string>('javascript');
  const [difficulty, setDifficulty] = useState<string>('Easy');
  const { user } = useAuth();

  const allLanguages = languages.sort((a, b) => a.name.localeCompare(b.name));

  if (!user) {
      // You can add a loading state or a redirect here.
      // For now, we'll just return null if there's no user.
      if (typeof window !== 'undefined') {
        window.location.href = '/';
      }
      return null;
  }

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold font-headline">Welcome back, {user.name}!</h1>
        <p className="text-muted-foreground text-lg mt-2">Ready for your next challenge?</p>
      </div>

       <Card className="w-full max-w-4xl mx-auto shadow-lg border-t-4 border-primary/50">
        <CardHeader className="text-center">
            <CardTitle className="text-2xl sm:text-3xl font-bold">Start a New Challenge</CardTitle>
            <CardDescription>Configure your challenge below and test your skills.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 p-6 sm:p-8">
            <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="space-y-3">
                <h2 className="flex items-center gap-2 text-lg font-semibold">
                <Code className="h-6 w-6 text-primary" />
                <span>1. Choose your Language</span>
                </h2>
                <Select onValueChange={setSelectedLanguage} value={selectedLanguage}>
                    <SelectTrigger className="w-full text-base py-6">
                    <SelectValue placeholder="Select a language..." />
                    </SelectTrigger>
                    <SelectContent>
                    {allLanguages.map((lang) => (
                        <SelectItem key={lang.value} value={lang.value}>
                        <div className="flex items-center gap-3">
                            <lang.icon className="h-5 w-5" />
                            {lang.name}
                        </div>
                        </SelectItem>
                    ))}
                    </SelectContent>
                </Select>
            </div>

            <div className="space-y-3">
                <h2 className="flex items-center gap-2 text-lg font-semibold">
                <Layers className="h-6 w-6 text-primary" />
                <span>2. Select Difficulty</span>
                </h2>
                <Tabs value={difficulty} onValueChange={setDifficulty} className="w-full">
                <TabsList className="grid w-full grid-cols-3 h-auto py-2">
                    <TabsTrigger value="Easy" className="py-2 text-base">Easy</TabsTrigger>
                    <TabsTrigger value="Medium" className="py-2 text-base">Medium</TabsTrigger>
                    <TabsTrigger value="Hard" className="py-2 text-base">Hard</TabsTrigger>
                </TabsList>
                </Tabs>
            </div>
            </div>

            <div className="pt-4">
            <Link href={`/play?lang=${selectedLanguage}&difficulty=${difficulty}`} passHref>
                <Button
                size="lg"
                className="w-full font-bold text-lg py-7"
                disabled={!selectedLanguage}
                >
                Start Challenge
                <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
            </Link>
            </div>
        </CardContent>
        </Card>
    </div>
  );
}
