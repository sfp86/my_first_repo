import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const recentGames = [
  {
    id: 1,
    homeTeam: "Lakers",
    homeScore: 118,
    awayTeam: "Warriors",
    awayScore: 112,
    date: "24 Oct 2025",
    status: "Final",
  },
  {
    id: 2,
    homeTeam: "Celtics",
    homeScore: 125,
    awayTeam: "Heat",
    awayScore: 119,
    date: "24 Oct 2025",
    status: "Final",
  },
  {
    id: 3,
    homeTeam: "Bucks",
    homeScore: 108,
    awayTeam: "76ers",
    awayScore: 115,
    date: "23 Oct 2025",
    status: "Final",
  },
  {
    id: 4,
    homeTeam: "Nuggets",
    homeScore: 122,
    awayTeam: "Suns",
    awayScore: 117,
    date: "23 Oct 2025",
    status: "Final",
  },
]

export function RecentGames() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-foreground">Resultados Recientes</CardTitle>
        <CardDescription>Últimos partidos finalizados</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentGames.map((game) => (
            <div
              key={game.id}
              className="flex items-center justify-between rounded-lg border border-border bg-secondary/50 p-4 transition-colors hover:bg-secondary"
            >
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="font-semibold text-foreground">{game.homeTeam}</div>
                  <div className="text-2xl font-bold text-primary">{game.homeScore}</div>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Badge variant="secondary" className="text-xs">
                    {game.status}
                  </Badge>
                  <span className="text-xs text-muted-foreground">vs</span>
                </div>
                <div className="text-left">
                  <div className="font-semibold text-foreground">{game.awayTeam}</div>
                  <div className="text-2xl font-bold text-foreground">{game.awayScore}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-muted-foreground">{game.date}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
