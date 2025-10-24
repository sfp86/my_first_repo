import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock } from "lucide-react"

const upcomingGames = [
  {
    id: 1,
    homeTeam: "Mavericks",
    awayTeam: "Clippers",
    date: "25 Oct 2025",
    time: "19:30",
  },
  {
    id: 2,
    homeTeam: "Knicks",
    awayTeam: "Nets",
    date: "25 Oct 2025",
    time: "20:00",
  },
  {
    id: 3,
    homeTeam: "Bulls",
    awayTeam: "Raptors",
    date: "26 Oct 2025",
    time: "18:00",
  },
  {
    id: 4,
    homeTeam: "Spurs",
    awayTeam: "Rockets",
    date: "26 Oct 2025",
    time: "20:30",
  },
  {
    id: 5,
    homeTeam: "Trail Blazers",
    awayTeam: "Kings",
    date: "27 Oct 2025",
    time: "21:00",
  },
]

export function UpcomingGames() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-foreground">Próximos Partidos</CardTitle>
        <CardDescription>Calendario de juegos programados</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {upcomingGames.map((game) => (
            <div
              key={game.id}
              className="flex items-center justify-between rounded-lg border border-border bg-secondary/50 p-3 transition-colors hover:bg-secondary"
            >
              <div className="flex items-center gap-3">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-foreground">{game.homeTeam}</span>
                  <span className="text-xs text-muted-foreground">vs</span>
                  <span className="text-sm font-semibold text-foreground">{game.awayTeam}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">{game.date}</div>
                  <div className="flex items-center gap-1 text-sm font-medium text-accent">
                    <Clock className="h-3 w-3" />
                    {game.time}
                  </div>
                </div>
                <Badge variant="outline" className="border-accent text-accent">
                  Programado
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
