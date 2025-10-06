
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
import { Code, HelpCircle, Layers, ShieldCheck, Star, Trophy } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { UserNav } from '@/components/auth/UserNav';

const FeatureCard = ({ icon, title, description }: { icon: React.ElementType, title: string, description: string }) => {
  const Icon = icon;
  return (
    <Card className="bg-secondary/30">
      <CardHeader className="flex flex-row items-center gap-4">
        <Icon className="h-10 w-10 text-primary" />
        <div>
          <CardTitle className="text-xl">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
};


export default function Home() {
  const [selectedLanguage, setSelectedLanguage] = useState<string>('javascript');
  const [difficulty, setDifficulty] = useState<string>('Easy');
  const { user } = useAuth();

  const allLanguages = languages.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="container mx-auto p-4 sm:p-6 md:p-8">
      <section className="text-center py-16 sm:py-20">
        <h1 className="text-5xl sm:text-7xl font-bold font-headline tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
          CodeGuess
        </h1>
        <p className="text-muted-foreground text-xl mt-4 max-w-3xl mx-auto">
          Test your coding knowledge against AI-generated challenges. Can you predict the output and climb the leaderboard?
        </p>
      </section>

      <section id="how-it-works" className="py-16 sm:py-20">
        <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold">How It Works</h2>
            <p className="text-muted-foreground mt-2">A simple and fun way to sharpen your skills.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
                icon={Layers}
                title="1. Select Your Challenge"
                description="Choose your favorite programming language and a difficulty level that suits you, from Easy to Hard."
            />
            <FeatureCard 
                icon={Code}
                title="2. Get a Code Snippet"
                description="Our AI will generate a unique code snippet for you to analyze. What will it do?"
            />
            <FeatureCard 
                icon={HelpCircle}
                title="3. Answer the Question"
                description="Predict the output or behavior of the code. Questions range from multiple-choice to free-text."
            />
            <FeatureCard 
                icon={Trophy}
                title="4. Score & Compete"
                description="Earn points for correct answers and race against the clock. See how you stack up on the leaderboard!"
            />
        </div>
      </section>

      <section id="start-game" className="py-16 sm:py-20">
         <Card className="w-full max-w-3xl mx-auto shadow-xl border-t-4 border-primary">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl sm:text-3xl font-semibold">Start a New Game</CardTitle>
              <CardDescription>Ready to prove your skills? Configure your game below.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 p-6 sm:p-8">
              <div className="grid md:grid-cols-2 gap-8">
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
                        <p>Please log in to start a game and save your score.</p>
                      </div>
                      <UserNav />
                    </div>
                  )}
              </div>
            </CardContent>
          </Card>
      </section>

       <section id="features" className="py-16 sm:py-20">
        <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold">What You'll Get</h2>
            <p className="text-muted-foreground mt-2">More than just a game, it's a learning tool.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
                <Star className="h-12 w-12 text-yellow-500 mb-4"/>
                <h3 className="text-xl font-semibold">Sharpen Your Skills</h3>
                <p className="text-muted-foreground mt-2">Quickly identify patterns and logic in unfamiliar code, a crucial skill for any developer.</p>
            </div>
             <div className="flex flex-col items-center">
                <Layers className="h-12 w-12 text-blue-500 mb-4"/>
                <h3 className="text-xl font-semibold">Learn New Languages</h3>
                <p className="text-muted-foreground mt-2">Expose yourself to the syntax and quirks of various programming languages in a low-pressure environment.</p>
            </div>
             <div className="flex flex-col items-center">
                <Trophy className="h-12 w-12 text-green-500 mb-4"/>
                <h3 className="text-xl font-semibold">Compete with Friends</h3>
                <p className="text-muted-foreground mt-2">Track your scores, climb the global and friends leaderboards, and earn bragging rights.</p>
            </div>
        </div>
      </section>
    </div>
  );
}

