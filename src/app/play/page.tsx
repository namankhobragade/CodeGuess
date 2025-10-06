"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { generateCodeSnippet } from "@/ai/flows/generate-code-snippets";
import { provideHint } from "@/ai/flows/provide-hints-for-code-questions";
import { generateQuestionsAboutCode } from "@/ai/flows/generate-questions-about-code";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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

const TOTAL_QUESTIONS = 10;
const TIME_LIMIT = 30;

export default function PlayPage() {
  const searchParams = useSearchParams();
  const lang = searchParams.get("lang") || "javascript";
  const difficulty =
    (searchParams.get("difficulty") as "Easy" | "Medium" | "Hard") || "Easy";

  const [gameState, setGameState] = React.useState<GameState>("loading");
  const [questions, setQuestions] = React.useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [score, setScore] = React.useState(0);
  const [userAnswer, setUserAnswer] = React.useState("");
  const [isCorrect, setIsCorrect] = React.useState<boolean | null>(null);
  const [timeLeft, setTimeLeft] = React.useState(TIME_LIMIT);
  const [incorrectAttempts, setIncorrectAttempts] = React.useState(0);
  const [hint, setHint] = React.useState<string | null>(null);
  const [timerKey, setTimerKey] = React.useState(0);

  const currentQuestion = questions[currentQuestionIndex];
  const LanguageIcon = languages.find(l => l.value === lang)?.icon || (() => null);

  const fetchQuestion = React.useCallback(async () => {
    setGameState("loading");
    setHint(null);
    setUserAnswer("");
    setIsCorrect(null);

    const snippet = await generateCodeSnippet({ language: lang, difficulty });
    const questionType: QuestionType = difficulty === "Easy" ? "Multiple-choice" : "Free-text";
    const questionDetails = await generateQuestionsAboutCode({
      codeSnippet: snippet.codeSnippet,
      language: lang,
      difficulty,
      questionType,
    });
    
    setQuestions((prev) => [
      ...prev,
      { ...questionDetails, codeSnippet: snippet.codeSnippet, questionType },
    ]);
    setGameState("playing");
    setTimeLeft(TIME_LIMIT);
    setTimerKey(prev => prev + 1);
  }, [lang, difficulty]);

  React.useEffect(() => {
    fetchQuestion();
  }, [fetchQuestion]);
  
  React.useEffect(() => {
    if (gameState !== "playing") return;

    if (timeLeft === 0) {
      handleAnswerSubmit();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, gameState]);

  const handleAnswerSubmit = async () => {
    const isAnswerCorrect =
      userAnswer.trim().toLowerCase() === currentQuestion.answer.trim().toLowerCase();
    
    setIsCorrect(isAnswerCorrect);
    setGameState("answered");

    if (isAnswerCorrect) {
      setScore((prev) => prev + (10 + timeLeft));
      setIncorrectAttempts(0);
    } else {
      setIncorrectAttempts((prev) => prev + 1);
      if (incorrectAttempts + 1 >= 2) {
        const hintData = await provideHint({
          codeSnippet: currentQuestion.codeSnippet,
          question: currentQuestion.question,
          incorrectAttempts: incorrectAttempts + 1,
          difficultyLevel: difficulty,
        });
        setHint(hintData.hint);
      }
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < TOTAL_QUESTIONS - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      if (currentQuestionIndex + 1 >= questions.length) {
        fetchQuestion();
      } else {
        setGameState("playing");
        setTimeLeft(TIME_LIMIT);
        setTimerKey(prev => prev + 1);
        setHint(null);
        setUserAnswer("");
        setIsCorrect(null);
      }
    } else {
      setGameState("gameOver");
    }
  };

  const restartGame = () => {
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setScore(0);
    setIncorrectAttempts(0);
    fetchQuestion();
  };

  if (gameState === "loading" && questions.length === 0) {
    return (
      <div className="flex h-[calc(100vh-80px)] w-full items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="ml-4 text-lg font-semibold">Generating your first question...</p>
      </div>
    );
  }

  if (gameState === "gameOver") {
    return (
      <div className="container mx-auto flex h-[calc(100vh-80px)] items-center justify-center p-4">
        <Card className="w-full max-w-md text-center shadow-2xl">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold font-headline mb-2">Game Over!</h2>
            <p className="text-lg text-muted-foreground mb-6">You completed the round.</p>
            <div className="space-y-4 text-left">
              <div className="flex justify-between items-center text-xl p-4 bg-secondary rounded-lg">
                <span className="font-medium">Final Score:</span>
                <span className="font-bold text-primary">{score}</span>
              </div>
              <div className="flex justify-between items-center text-xl p-4 bg-secondary rounded-lg">
                <span className="font-medium">Correct Answers:</span>
                <span className="font-bold text-green-600">{score > 0 ? questions.filter((_, i) => (score / (10 + TIME_LIMIT)) > i).length: 0}/{TOTAL_QUESTIONS}</span>
              </div>
            </div>
            <div className="mt-8 flex gap-4">
              <Button onClick={restartGame} className="w-full" variant="outline">
                <RefreshCw className="mr-2 h-4 w-4" /> Play Again
              </Button>
              <Link href="/" className="w-full">
                <Button className="w-full">New Game</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!currentQuestion) return null;

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <header className="mb-4">
        <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2 text-lg font-semibold">
                <LanguageIcon className="h-6 w-6" />
                <span>{lang} ({difficulty})</span>
            </div>
          <div className="text-lg font-bold">Score: <span className="text-primary">{score}</span></div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium w-24">Question {currentQuestionIndex + 1}/{TOTAL_QUESTIONS}</span>
          <Progress value={(timeLeft / TIME_LIMIT) * 100} className="w-full" />
           <span className="text-lg font-bold w-16 text-right">{timeLeft}s</span>
        </div>
      </header>
      
      <div className="space-y-6">
        <CodeSnippet code={currentQuestion.codeSnippet} language={lang} />

        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4">{currentQuestion.question}</h2>
            {currentQuestion.questionType === "Multiple-choice" ? (
              <RadioGroup value={userAnswer} onValueChange={setUserAnswer} disabled={gameState !== "playing"}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {currentQuestion.options?.map((option, index) => {
                      const isLong = option.length > 40;
                      return (
                        <Label
                          key={index}
                          htmlFor={`option-${index}`}
                          className={cn(
                            "flex items-center space-x-3 rounded-lg border p-4 transition-colors cursor-pointer hover:bg-accent",
                            "has-[:checked]:bg-primary/10 has-[:checked]:border-primary has-[:checked]:ring-2 has-[:checked]:ring-primary/50",
                            isLong && "sm:col-span-2",
                            gameState !== 'playing' && "cursor-not-allowed opacity-70"
                          )}
                        >
                          <RadioGroupItem value={option} id={`option-${index}`} className="shrink-0" />
                          <span className="text-base font-normal">{option}</span>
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
                className="text-base"
              />
            )}
          </CardContent>
        </Card>

        {gameState === "playing" && (
          <Button onClick={handleAnswerSubmit} className="w-full" size="lg">Submit Answer</Button>
        )}

        {gameState === "answered" && (
          <div className="space-y-4">
            <Alert variant={isCorrect ? "default" : "destructive"} className={isCorrect ? "border-green-500" : ""}>
                {isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
              <AlertTitle>{isCorrect ? "Correct!" : "Incorrect!"}</AlertTitle>
              <AlertDescription>
                {!isCorrect && `The correct answer is: ${currentQuestion.answer}`}
              </AlertDescription>
            </Alert>
            
            {hint && (
                 <Alert>
                    <Lightbulb className="h-4 w-4" />
                    <AlertTitle>Hint</AlertTitle>
                    <AlertDescription>{hint}</AlertDescription>
                </Alert>
            )}

            <Button onClick={handleNextQuestion} className="w-full" size="lg">
              Next Question <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
