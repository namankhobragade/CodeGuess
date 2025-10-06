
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
import { Code, HelpCircle, Layers, ShieldCheck, Star, Trophy, ArrowRight } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { UserNav } from '@/components/auth/UserNav';
import { cn } from '@/lib/utils';

const FeatureCard = ({ icon, title, description }: { icon: React.ElementType, title: string, description: string }) => {
  const Icon = icon;
  return (
    <div className="bg-card p-6 rounded-lg border">
      <Icon className="h-10 w-10 text-primary mb-4" />
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
};


export default function Home() {
  const [selectedLanguage, setSelectedLanguage] = useState<string>('javascript');
  const [difficulty, setDifficulty] = useState<string>('Easy');
  const { user } = useAuth();

  const allLanguages = languages.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="container mx-auto text-center py-20 sm:py-32">
          <h1 className="text-5xl sm:text-7xl font-extrabold font-headline tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-primary to-foreground/80">
            CodeGuess
          </h1>
          <p className="text-muted-foreground text-lg sm:text-xl mt-6 max-w-3xl mx-auto">
            Test your coding intuition against AI-generated challenges. Can you predict the output and master the code?
          </p>
        </section>

        <section id="start-game" className="container mx-auto pb-20 sm:pb-32">
         <Card className="w-full max-w-4xl mx-auto shadow-lg border-t-4 border-primary/50">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl sm:text-3xl font-bold">Start a New Challenge</CardTitle>
              <CardDescription>Ready to prove your skills? Configure your challenge below.</CardDescription>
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
                {user ? (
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
                  ) : (
                    <div className="text-center p-6 rounded-lg bg-secondary border border-dashed">
                      <div className="flex justify-center items-center gap-3 text-muted-foreground mb-4">
                        <ShieldCheck className="h-6 w-6" />
                        <p className="text-lg">Please log in to start a challenge and save your score.</p>
                      </div>
                      <UserNav />
                    </div>
                  )}
              </div>
            </CardContent>
          </Card>
        </section>
        
        <section id="how-it-works" className="bg-card border-y">
          <div className="container mx-auto py-20 sm:py-32">
            <div className="text-center mb-16">
                <h2 className="text-4xl sm:text-5xl font-extrabold">How It Works</h2>
                <p className="text-muted-foreground mt-4 text-lg">A simple and fun way to sharpen your coding skills.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <FeatureCard 
                    icon={Layers}
                    title="1. Select Challenge"
                    description="Choose your favorite programming language and a difficulty level that suits you, from Easy to Hard."
                />
                <FeatureCard 
                    icon={Code}
                    title="2. Analyze Code"
                    description="Our AI generates a unique code snippet for you to analyze. What will it do? The clock is ticking!"
                />
                <FeatureCard 
                    icon={HelpCircle}
                    title="3. Answer Question"
                    description="Predict the output or behavior of the code. Questions range from multiple-choice to free-text."
                />
                <FeatureCard 
                    icon={Trophy}
                    title="4. Score & Compete"
                    description="Earn points for correct answers and race against the clock. See how you stack up on the leaderboard!"
                />
            </div>
          </div>
        </section>

       <section id="features" className="container mx-auto py-20 sm:py-32">
        <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-extrabold">What You'll Get</h2>
            <p className="text-muted-foreground mt-4 text-lg">More than just a game—it's a powerful learning tool.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 text-center max-w-6xl mx-auto">
            <div className="flex flex-col items-center p-6">
                <div className="flex items-center justify-center h-20 w-20 rounded-full bg-primary/10 text-primary mb-6">
                    <Star className="h-10 w-10"/>
                </div>
                <h3 className="text-2xl font-bold">Sharpen Your Skills</h3>
                <p className="text-muted-foreground mt-2 max-w-xs">Quickly identify patterns and logic in unfamiliar code, a crucial skill for any developer.</p>
            </div>
             <div className="flex flex-col items-center p-6">
                <div className="flex items-center justify-center h-20 w-20 rounded-full bg-primary/10 text-primary mb-6">
                    <Layers className="h-10 w-10"/>
                </div>
                <h3 className="text-2xl font-bold">Learn New Languages</h3>
                <p className="text-muted-foreground mt-2 max-w-xs">Expose yourself to the syntax and quirks of various programming languages in a low-pressure environment.</p>
            </div>
             <div className="flex flex-col items-center p-6">
                <div className="flex items-center justify-center h-20 w-20 rounded-full bg-primary/10 text-primary mb-6">
                    <Trophy className="h-10 w-10"/>
                </div>
                <h3 className="text-2xl font-bold">Compete with Friends</h3>
                <p className="text-muted-foreground mt-2 max-w-xs">Track your scores, climb the global and friends leaderboards, and earn bragging rights.</p>
            </div>
        </div>
      </section>
      </main>
    </div>
  );
}
