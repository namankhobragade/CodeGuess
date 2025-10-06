
"use client";

import * as React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FeatureCard } from '@/components/FeatureCard';
import { Code, HelpCircle, Layers, ShieldCheck, Star, Trophy, ArrowRight } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { UserNav } from '@/components/auth/UserNav';

export default function Home() {
  const { user } = useAuth();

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
          <div className="mt-10">
            {user ? (
                <Link href="/dashboard" passHref>
                  <Button
                    size="lg"
                    className="font-bold text-lg py-7"
                  >
                    Go to Your Dashboard
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              ) : (
                <div className="text-center p-6 rounded-lg bg-secondary border border-dashed max-w-md mx-auto">
                  <div className="flex justify-center items-center gap-3 text-muted-foreground mb-4">
                    <ShieldCheck className="h-6 w-6" />
                    <p className="text-lg">Please log in to start a challenge.</p>
                  </div>
                  <UserNav />
                </div>
              )}
          </div>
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
