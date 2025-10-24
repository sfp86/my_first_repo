import { Search, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"

export function NbaHeader() {
  return (
    <>
      {/* Top Navigation Bar */}
      <div className="bg-[#1a1a1a] text-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-12">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="bg-[#c8102e] px-2 py-1 font-bold text-sm">ESPN</div>
                <span className="text-sm font-semibold">DEPORTES</span>
              </div>
              <nav className="hidden md:flex items-center gap-4 text-sm">
                <a href="#" className="hover:underline">
                  Fútbol
                </a>
                <a href="#" className="hover:underline">
                  MLB
                </a>
                <a href="#" className="hover:underline">
                  F. Americano
                </a>
                <a href="#" className="hover:underline">
                  Básquetbol
                </a>
                <a href="#" className="hover:underline">
                  F1
                </a>
                <a href="#" className="hover:underline">
                  Boxeo
                </a>
                <a href="#" className="hover:underline">
                  WNBA
                </a>
                <a href="#" className="hover:underline">
                  Más Deportes
                </a>
              </nav>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hidden md:flex">
                Watch
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hidden md:flex">
                Juegos
              </Button>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <Search className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 md:hidden">
                <Menu className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* NBA Sub-navigation */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-6 h-14">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#1d428a] rounded flex items-center justify-center">
                <svg viewBox="0 0 50 50" className="w-6 h-6 fill-white">
                  <path d="M25 2L2 13v24l23 11 23-11V13L25 2zm0 4.5L43 16v18L25 43.5 7 34V16l18-9.5z" />
                  <path d="M25 10c-8.3 0-15 6.7-15 15s6.7 15 15 15 15-6.7 15-15-6.7-15-15-15zm0 2c7.2 0 13 5.8 13 13s-5.8 13-13 13-13-5.8-13-13 5.8-13 13-13z" />
                </svg>
              </div>
              <span className="font-bold text-xl">NBA</span>
            </div>
            <nav className="hidden lg:flex items-center gap-5 text-sm font-medium">
              <a href="#" className="hover:text-primary transition-colors">
                Portada
              </a>
              <a href="#" className="text-primary border-b-2 border-primary pb-[18px] pt-[20px]">
                Resultados
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Calendario
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Posiciones
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Estadísticas
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Equipos
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Power Index
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Jugadores
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Draft
              </a>
            </nav>
          </div>
        </div>
      </div>
    </>
  )
}
