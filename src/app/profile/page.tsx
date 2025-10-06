import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Medal, Star, Target, Zap } from "lucide-react"

const MOCK_USER = {
  name: "Alex Doe",
  avatar: "https://picsum.photos/seed/1/100/100",
  totalScore: 9850,
  gamesPlayed: 124,
  rank: 1,
  achievements: [
    { icon: Star, text: "5-Day Streak" },
    { icon: Zap, text: "JS Master" },
    { icon: Target, text: "Perfect Round" },
  ],
}

export default function ProfilePage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card className="max-w-4xl mx-auto shadow-lg">
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <Avatar className="h-24 w-24 border-4 border-primary">
            <AvatarImage src={MOCK_USER.avatar} alt={MOCK_USER.name} data-ai-hint="avatar person" />
            <AvatarFallback>{MOCK_USER.name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <CardTitle className="text-4xl font-headline">{MOCK_USER.name}</CardTitle>
            <CardDescription className="text-lg">
              Rank #{MOCK_USER.rank} on the global leaderboard.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-8">
          <div>
            <h3 className="text-xl font-semibold mb-4">Statistics</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-3xl">{MOCK_USER.totalScore.toLocaleString()}</CardTitle>
                  <CardDescription>Total Score</CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-3xl">{MOCK_USER.gamesPlayed}</CardTitle>
                  <CardDescription>Games Played</CardDescription>
                </CardHeader>
              </Card>
               <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-3xl">
                    <Medal className="text-yellow-500 h-7 w-7"/> #{MOCK_USER.rank}
                  </CardTitle>
                  <CardDescription>Leaderboard Rank</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-4">Achievements</h3>
            <div className="flex flex-wrap gap-3">
              {MOCK_USER.achievements.map((ach, i) => (
                <Badge key={i} variant="outline" className="text-base p-2 border-primary/50">
                  <ach.icon className="h-4 w-4 mr-2 text-primary" />
                  {ach.text}
                </Badge>
              ))}
            </div>
          </div>
          
          <Separator />
          
          <div>
            <h3 className="text-xl font-semibold mb-4">Edit Profile</h3>
            <div className="space-y-4 max-w-md">
                <div className="space-y-2">
                    <Label htmlFor="username">Username</Label>
                    <Input id="username" defaultValue={MOCK_USER.name} disabled />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="avatar">Avatar URL</Label>
                    <Input id="avatar" defaultValue={MOCK_USER.avatar} disabled />
                </div>
            </div>
          </div>
        </CardContent>
        <CardFooter>
            <Button disabled>Save Changes</Button>
        </CardFooter>
      </Card>
    </div>
  )
}
