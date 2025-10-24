import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const standings = [
  { position: 1, team: "Celtics", wins: 5, losses: 0, pct: "1.000" },
  { position: 2, team: "Bucks", wins: 4, losses: 1, pct: ".800" },
  { position: 3, team: "76ers", wins: 4, losses: 1, pct: ".800" },
  { position: 4, team: "Heat", wins: 3, losses: 2, pct: ".600" },
  { position: 5, team: "Knicks", wins: 3, losses: 2, pct: ".600" },
  { position: 6, team: "Cavaliers", wins: 2, losses: 3, pct: ".400" },
  { position: 7, team: "Hawks", wins: 2, losses: 3, pct: ".400" },
  { position: 8, team: "Nets", wins: 1, losses: 4, pct: ".200" },
]

export function StandingsOverview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-foreground">Clasificación Este</CardTitle>
        <CardDescription>Posiciones actuales de la conferencia</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 border-b border-border pb-2 text-xs font-medium text-muted-foreground">
            <div className="w-8">#</div>
            <div>Equipo</div>
            <div className="w-12 text-center">V</div>
            <div className="w-12 text-center">D</div>
            <div className="w-16 text-right">PCT</div>
          </div>
          {standings.map((team) => (
            <div
              key={team.position}
              className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 rounded-lg p-2 transition-colors hover:bg-secondary/50"
            >
              <div className="flex w-8 items-center justify-center">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                  {team.position}
                </span>
              </div>
              <div className="flex items-center font-semibold text-foreground">{team.team}</div>
              <div className="flex w-12 items-center justify-center text-sm text-foreground">{team.wins}</div>
              <div className="flex w-12 items-center justify-center text-sm text-muted-foreground">{team.losses}</div>
              <div className="flex w-16 items-center justify-end text-sm font-medium text-accent">{team.pct}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
