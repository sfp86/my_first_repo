"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react"

const weekDays = [
  { short: "LUN", date: "21 OCT", full: "Lunes, 21 de Octubre, 2025" },
  { short: "MAR", date: "22 OCT", full: "Martes, 22 de Octubre, 2025" },
  { short: "MIÉ", date: "23 OCT", full: "Miércoles, 23 de Octubre, 2025" },
  { short: "JUE", date: "24 OCT", full: "Jueves, 24 de Octubre, 2025" },
  { short: "VIE", date: "25 OCT", full: "Viernes, 25 de Octubre, 2025" },
  { short: "SÁB", date: "26 OCT", full: "Sábado, 26 de Octubre, 2025" },
  { short: "DOM", date: "27 OCT", full: "Domingo, 27 de Octubre, 2025" },
]

const gamesData = {
  3: [
    {
      time: "1:30 AM",
      homeTeam: "Thunder",
      awayTeam: "Pacers",
      homeRecord: "1-0, 0-0 Visitante",
      awayRecord: "0-0, 0-0 Local",
      venue: "Gainbridge Fieldhouse",
      location: "Indianapolis, IN",
      featured: {
        player: "S. Gilgeous-Alexander",
        position: "#2 - OKC",
        stats: "35.0 PPG, 5.0 RPG, 5.0 APG",
      },
    },
    {
      time: "4:00 AM",
      homeTeam: "Nuggets",
      awayTeam: "Warriors",
      homeRecord: "0-0, 0-0 Visitante",
      awayRecord: "1-0, 0-0 Local",
      venue: "Chase Center",
      location: "San Francisco, CA",
      featured: {
        player: "J. Butler III",
        position: "#10 - GS",
        stats: "31.0 PPG, 5.0 RPG, 4.0 APG",
      },
    },
  ],
  4: [
    { time: "12:30 AM", homeTeam: "Milwaukee", awayTeam: "Toronto" },
    { time: "1:00 AM", homeTeam: "Atlanta", awayTeam: "Orlando" },
    { time: "1:30 AM", homeTeam: "Cleveland", awayTeam: "Brooklyn" },
    { time: "1:30 AM", homeTeam: "Boston", awayTeam: "New York" },
    { time: "2:00 AM", homeTeam: "Detroit", awayTeam: "Houston" },
    { time: "2:00 AM", homeTeam: "Miami", awayTeam: "Memphis" },
    { time: "2:00 AM", homeTeam: "San Antonio", awayTeam: "New Orleans" },
    { time: "2:30 AM", homeTeam: "Washington", awayTeam: "Dallas" },
    { time: "4:00 AM", homeTeam: "Minnesota", awayTeam: "Los Angeles" },
    { time: "4:00 AM", homeTeam: "Golden State", awayTeam: "Portland" },
    { time: "4:00 AM", homeTeam: "Utah", awayTeam: "Sacramento" },
    { time: "4:30 AM", homeTeam: "Phoenix", awayTeam: "LA" },
  ],
}

export function GamesSchedule() {
  const [selectedDay, setSelectedDay] = useState(3)

  const games = gamesData[selectedDay as keyof typeof gamesData] || []
  const hasDetailedView = selectedDay === 3

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-foreground">Resultados de NBA</h1>
        </div>
      </header>

      {/* Date Navigation */}
      <div className="border-b bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 py-3">
            <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <div className="flex gap-1 flex-1 overflow-x-auto scrollbar-hide">
              {weekDays.map((day, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedDay(index)}
                  className={`flex flex-col items-center min-w-[70px] px-3 py-2 rounded-lg transition-all ${
                    selectedDay === index
                      ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                      : "hover:bg-muted text-muted-foreground"
                  }`}
                >
                  <span className="text-xs uppercase">{day.short}</span>
                  <span className="text-xs font-semibold">{day.date.split(" ")[0]}</span>
                  <span className="text-xs">{day.date.split(" ")[1]}</span>
                </button>
              ))}
            </div>

            <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
              <ChevronRight className="h-4 w-4" />
            </Button>

            <Button variant="outline" size="icon" className="h-8 w-8 shrink-0 bg-transparent">
              <Calendar className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Games Content */}
      <main className="container mx-auto px-4 py-6">
        <h2 className="text-xl font-bold mb-6 text-foreground">{weekDays[selectedDay].full}</h2>

        {hasDetailedView ? (
          <div className="space-y-4">
            {games.map((game, index) => (
              <Card key={index} className="p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="grid md:grid-cols-[1fr_auto] gap-6">
                  {/* Game Info */}
                  <div>
                    <div className="flex items-center gap-2 text-sm mb-4">
                      <span className="font-bold text-primary">{game.time}</span>
                    </div>

                    <div className="space-y-4">
                      {/* Away Team */}
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center border-2 border-primary/20">
                          <span className="text-xs font-bold text-primary">
                            {game.awayTeam.substring(0, 3).toUpperCase()}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="font-bold text-lg">{game.awayTeam}</div>
                          <div className="text-sm text-muted-foreground">{game.awayRecord}</div>
                        </div>
                      </div>

                      {/* Home Team */}
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent/10 to-accent/5 flex items-center justify-center border-2 border-accent/20">
                          <span className="text-xs font-bold text-accent">
                            {game.homeTeam.substring(0, 3).toUpperCase()}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="font-bold text-lg">{game.homeTeam}</div>
                          <div className="text-sm text-muted-foreground">{game.homeRecord}</div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t">
                      <div className="text-sm font-semibold text-foreground">{game.venue}</div>
                      <div className="text-sm text-muted-foreground">{game.location}</div>
                    </div>
                  </div>

                  {/* Featured Player */}
                  {game.featured && (
                    <div className="md:border-l md:pl-6 flex flex-col">
                      <div className="text-xs font-bold text-muted-foreground mb-3 uppercase tracking-wide">
                        Jugadores a Seguir
                      </div>
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-white shadow-md">
                          <span className="text-sm font-bold">
                            {game.featured.player
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <div>
                          <div className="font-bold text-sm">{game.featured.player}</div>
                          <div className="text-xs text-muted-foreground mb-2">{game.featured.position}</div>
                          <div className="text-sm font-semibold text-foreground">{game.featured.stats}</div>
                        </div>
                      </div>
                      <Button className="w-full mt-4 bg-transparent" variant="outline">
                        Ver Juego
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b bg-muted/30">
                  <tr>
                    <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                      Partido
                    </th>
                    <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                      Hora
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {games.map((game, index) => (
                    <tr key={index} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center border border-primary/20">
                              <span className="text-[10px] font-bold text-primary">
                                {game.awayTeam.substring(0, 3).toUpperCase()}
                              </span>
                            </div>
                            <span className="text-sm font-semibold">{game.awayTeam}</span>
                          </div>
                          <span className="text-muted-foreground text-sm">en</span>
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent/10 to-accent/5 flex items-center justify-center border border-accent/20">
                              <span className="text-[10px] font-bold text-accent">
                                {game.homeTeam.substring(0, 3).toUpperCase()}
                              </span>
                            </div>
                            <span className="text-sm font-semibold">{game.homeTeam}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm text-primary font-bold">{game.time}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </main>
    </div>
  )
}
