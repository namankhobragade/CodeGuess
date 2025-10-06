import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Medal, Trophy } from "lucide-react"

const MOCK_LEADERBOARD = [
  { rank: 1, name: "Alex", score: 9850, avatar: "https://picsum.photos/seed/101/40/40" },
  { rank: 2, name: "Maria", score: 9500, avatar: "https://picsum.photos/seed/102/40/40" },
  { rank: 3, name: "GuestUser123", score: 9200, avatar: "https://picsum.photos/seed/103/40/40" },
  { rank: 4, name: "Sam", score: 8800, avatar: "https://picsum.photos/seed/104/40/40" },
  { rank: 5, name: "Jordan", score: 8550, avatar: "https://picsum.photos/seed/105/40/40" },
  { rank: 6, name: "Casey", score: 8100, avatar: "https://picsum.photos/seed/106/40/40" },
  { rank: 7, name: "Taylor", score: 7800, avatar: "https://picsum.photos/seed/107/40/40" },
  { rank: 8, name: "Jamie", score: 7500, avatar: "https://picsum.photos/seed/108/40/40" },
  { rank: 9, name: "Pat", score: 7200, avatar: "https://picsum.photos/seed/109/40/40" },
  { rank: 10, name: "Chris", score: 6900, avatar: "https://picsum.photos/seed/110/40/40" },
]

const MOCK_FRIENDS_LEADERBOARD = [
    { rank: 1, name: "Sam", score: 8800, avatar: "https://picsum.photos/seed/104/40/40" },
    { rank: 2, name: "You", score: 8550, avatar: "https://picsum.photos/seed/1/40/40" },
    { rank: 3, name: "Jamie", score: 7500, avatar: "https://picsum.photos/seed/108/40/40" },
    { rank: 4, name: "Pat", score: 7200, avatar: "https://picsum.photos/seed/109/40/40" },
]

const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-yellow-500" />
    if (rank === 2) return <Trophy className="h-5 w-5 text-gray-400" />
    if (rank === 3) return <Trophy className="h-5 w-5 text-yellow-700" />
    return <span className="text-muted-foreground font-medium">{rank}</span>
}

const LeaderboardTable = ({data, highlightUser}: {data: typeof MOCK_LEADERBOARD, highlightUser?: string}) => (
    <Table>
    <TableHeader>
      <TableRow>
        <TableHead className="w-[80px]">Rank</TableHead>
        <TableHead>Player</TableHead>
        <TableHead className="text-right">Score</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {data.map((player) => (
        <TableRow key={player.rank} className={player.name === highlightUser ? "bg-accent" : ""}>
          <TableCell>
            <div className="flex items-center justify-center h-full w-full">{getRankIcon(player.rank)}</div>
          </TableCell>
          <TableCell>
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9">
                <AvatarImage src={player.avatar} alt={player.name} data-ai-hint="avatar person" />
                <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="font-medium">{player.name}</span>
            </div>
          </TableCell>
          <TableCell className="text-right font-semibold">{player.score.toLocaleString()}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
)


export default function LeaderboardPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card className="max-w-4xl mx-auto shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Medal className="h-8 w-8 text-primary" />
            <CardTitle className="text-3xl font-headline">Leaderboard</CardTitle>
          </div>
          <CardDescription>See who's at the top of the CodeGuess world.</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="global">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="global">Global</TabsTrigger>
              <TabsTrigger value="friends">Friends</TabsTrigger>
            </TabsList>
            <TabsContent value="global">
                <LeaderboardTable data={MOCK_LEADERBOARD} />
            </TabsContent>
            <TabsContent value="friends">
                <LeaderboardTable data={MOCK_FRIENDS_LEADERBOARD} highlightUser="You" />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
