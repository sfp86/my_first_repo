import { NbaHeader } from "@/components/nba-header"
import { GamesSchedule } from "@/components/games-schedule"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <NbaHeader />
      <GamesSchedule />
    </div>
  )
}
