"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { generateCodeSnippet } from "@/ai/flows/generate-code-snippets";
import { provideHint } from "@/ai/flows/provide-hints-for-code-questions";
import { generateQuestionsAboutCode } from "@/ai/flows/generate-questions-about-code";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeSnippet } from "@/components/CodeBlock";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Lightbulb,
  Loader2,
  RefreshCw,
  XCircle,
  Home,
  Trophy,
} from "lucide-react";
import Link from "next/link";
import { languages } from "@/lib/languages";
import { cn } from "@/lib/utils";

type GameState = "loading" | "playing" | "answered" | "gameOver";
type QuestionType = "Multiple-choice" | "Free-text";

type Question = {
  codeSnippet: string;
  question: string;
  options?: string[];
  answer: string;
  questionType: QuestionType;
};

const TIME_LIMIT = 30;

export default function PlayPage() {
  const searchParams = useSearchParams();
  const lang = searchParams.get("lang") || "javascript";
  const difficulty =
    (searchParams.get("difficulty") as "Easy" | "Medium" | "Hard") || "Easy";

  const [gameState, setGameState] = React.useState<GameState>("loading");
  const [question, setQuestion] = React.useState<Question | null>(null);
  const [score, setScore] = React.useState(0);
  const [userAnswer, setUserAnswer] = React.useState("");
  const [isCorrect, setIsCorrect] = React.useState<boolean | null>(null);
  const [timeLeft, setTimeLeft] = React.useState(TIME_LIMIT);
  const [incorrectAttempts, setIncorrectAttempts] = React.useState(0);
  const [hint, setHint] = React.useState<string | null>(null);
  const [timerKey, setTimerKey] = React.useState(Date.now());

  const LanguageIcon = languages.find(l => l.value === lang)?.icon || (() => null);

  const fetchQuestion = React.useCallback(async () => {
    setGameState("loading");
    setHint(null);
    setUserAnswer("");
    setIsCorrect(null);
    setIncorrectAttempts(0);
    setScore(0);

    try {
      const snippet = await generateCodeSnippet({ language: lang, difficulty });
      const questionType: QuestionType = difficulty === "Easy" ? "Multiple-choice" : "Free-text";
      const questionDetails = await generateQuestionsAboutCode({
        codeSnippet: snippet.codeSnippet,
        language: lang,
        difficulty,
        questionType,
      });
      
      setQuestion({ ...questionDetails, codeSnippet: snippet.codeSnippet, questionType });
      setGameState("playing");
      setTimeLeft(TIME_LIMIT);
      setTimerKey(Date.now());
    } catch (error) {
      console.error("Failed to fetch question:", error);
      // TODO: Handle error state in UI
    }
  }, [lang, difficulty]);

  React.useEffect(() => {
    fetchQuestion();
  }, [fetchQuestion]);
  
  React.useEffect(() => {
    if (gameState !== "playing") return;

    if (timeLeft <= 0) {
      handleAnswerSubmit();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => (prevTime > 0 ? prevTime - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, gameState, timerKey]);

  const handleAnswerSubmit = async () => {
    if (!question) return;
    const isAnswerCorrect =
      userAnswer.trim().toLowerCase() === question.answer.trim().toLowerCase();
    
    setIsCorrect(isAnswerCorrect);
    setGameState("answered");

    if (isAnswerCorrect) {
      setScore(10 + timeLeft);
    } else {
      setIncorrectAttempts((prev) => prev + 1);
      if (incorrectAttempts >= 1) { // Request hint on 2nd incorrect attempt onwards
        const hintData = await provideHint({
          codeSnippet: question.codeSnippet,
          question: question.question,
          incorrectAttempts: incorrectAttempts + 1,
          difficultyLevel: difficulty,
        });
        setHint(hintData.hint);
      }
    }
  };

  const handleNextChallenge = () => {
    fetchQuestion();
  };
  
  const handleFinish = () => {
    setGameState("gameOver");
  }

  if (gameState === "loading") {
    return (
      <div className="flex flex-col h-[calc(100vh-80px)] w-full items-center justify-center gap-4 text-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="text-lg font-semibold text-muted-foreground">Generating your challenge...</p>
        <p className="max-w-xs text-sm text-muted-foreground/80">The AI is crafting a unique code snippet just for you. Get ready!</p>
      </div>
    );
  }

  if (gameState === "gameOver") {
    return (
      <div className="container mx-auto flex h-[calc(100vh-80px)] items-center justify-center p-4">
        <Card className="w-full max-w-lg text-center shadow-2xl animate-in fade-in-50 zoom-in-95">
          <CardHeader>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                  <Trophy className="h-10 w-10 text-primary"/>
              </div>
            <CardTitle className="text-3xl font-bold font-headline">Challenge Complete!</CardTitle>
            <p className="text-lg text-muted-foreground pt-2">Here's how you did:</p>
          </CardHeader>
          <CardContent className="space-y-6">
              <div className="text-6xl font-bold text-primary">{score}</div>
              <p className="font-medium text-muted-foreground">{isCorrect ? "Excellent work!" : "Better luck next time!"}</p>
          </CardContent>
          <CardFooter className="mt-6 flex flex-col sm:flex-row gap-4">
              <Button onClick={handleNextChallenge} className="w-full" variant="outline">
                <RefreshCw className="mr-2 h-4 w-4" /> Try another
              </Button>
              <Link href="/" className="w-full">
                <Button className="w-full"><Home className="mr-2 h-4 w-4" /> Back to Home</Button>
              </Link>
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (!question) return null;

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <header className="mb-6">
        <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3 text-lg font-semibold">
                <LanguageIcon className="h-7 w-7" />
                <span>{lang} ({difficulty})</span>
            </div>
          <div className="text-lg font-bold text-right">Score: <span className="text-primary text-2xl">{score}</span></div>
        </div>
        <div className="flex items-center gap-4">
          <Progress key={timerKey} value={(timeLeft / TIME_LIMIT) * 100} className="h-3" />
          <span className="text-xl font-bold w-16 text-right tabular-nums">{timeLeft}s</span>
        </div>
      </header>
      
      <div className="space-y-6">
        <CodeSnippet code={question.codeSnippet} language={lang} />

        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-6">{question.question}</h2>
            {question.questionType === "Multiple-choice" ? (
              <RadioGroup value={userAnswer} onValueChange={setUserAnswer} disabled={gameState !== "playing"}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {question.options?.map((option, index) => {
                      const isLong = option.length > 50;
                      return (
                        <Label
                          key={index}
                          htmlFor={`option-${index}`}
                          className={cn(
                            "flex items-center space-x-4 rounded-lg border p-4 transition-colors cursor-pointer hover:bg-accent/80",
                            "has-[:checked]:bg-primary/10 has-[:checked]:border-primary has-[:checked]:ring-2 has-[:checked]:ring-primary/50",
                            isLong && "sm:col-span-2",
                            gameState !== 'playing' && "cursor-not-allowed opacity-60"
                          )}
                        >
                          <RadioGroupItem value={option} id={`option-${index}`} className="shrink-0 h-5 w-5" />
                          <span className="text-base font-mono">{option}</span>
                        </Label>
                      );
                    })}
                  </div>
              </RadioGroup>
            ) : (
              <Textarea
                placeholder="Type your answer here..."
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                disabled={gameState !== "playing"}
                className="text-base font-mono min-h-[120px]"
              />
            )}
          </CardContent>
        </Card>

        {gameState === "playing" && (
          <Button onClick={handleAnswerSubmit} className="w-full text-lg py-6" size="lg" disabled={!userAnswer}>Submit Answer</Button>
        )}

        {gameState === "answered" && (
          <div className="space-y-4 animate-in fade-in-50">
            <Alert variant={isCorrect ? "success" : "destructive"}>
                {isCorrect ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
              <AlertTitle className="text-lg">{isCorrect ? "Correct!" : "Incorrect!"}</AlertTitle>
              <AlertDescription>
                {!isCorrect && <div className="pt-2">The correct answer is: <strong className="font-mono">{question.answer}</strong></div>}
              </AlertDescription>
            </Alert>
            
            {hint && (
                 <Alert>
                    <Lightbulb className="h-4 w-4" />
                    <AlertTitle>Here's a hint</AlertTitle>
                    <AlertDescription className="pt-1">{hint}</AlertDescription>
                </Alert>
            )}

            <Button onClick={handleFinish} className="w-full text-lg py-6" size="lg">
              Finish & See Score <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
