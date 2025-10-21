"use client"

import { useState } from "react"
import { Church, Lightbulb, ArrowLeft } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function PrayersAdvicePage() {
  const [view, setView] = useState<"main" | "prayers" | "advice">("main")

  return (
    <div className="h-full overflow-y-auto custom-scrollbar p-3 sm:p-4 md:p-6 max-w-7xl mx-auto">
      {view === "main" && (
        <>
          <div className="mb-4 sm:mb-6 animate-slide-in-right">
            <h1 className="text-2xl sm:text-3xl font-bold text-liturgical-primary mb-2">Prières et Conseils</h1>
            <p className="text-sm sm:text-base text-muted-foreground">Ressources spirituelles pour nourrir votre foi</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <Card
              className="liturgical-card hover-lift cursor-pointer transition-all"
              onClick={() => setView("prayers")}
            >
              <CardContent className="p-6 sm:p-8 text-center">
                <Church className="h-16 w-16 sm:h-20 sm:w-20 text-liturgical-primary mx-auto mb-4" />
                <h2 className="text-xl sm:text-2xl font-bold text-liturgical-primary mb-2">Prières</h2>
                <p className="text-sm text-muted-foreground">150 prières traditionnelles de l'Église</p>
              </CardContent>
            </Card>

            <Card
              className="liturgical-card hover-lift cursor-pointer transition-all"
              onClick={() => setView("advice")}
            >
              <CardContent className="p-6 sm:p-8 text-center">
                <Lightbulb className="h-16 w-16 sm:h-20 sm:w-20 text-liturgical-primary mx-auto mb-4" />
                <h2 className="text-xl sm:text-2xl font-bold text-liturgical-primary mb-2">Conseils</h2>
                <p className="text-sm text-muted-foreground">100 conseils spirituels pour votre cheminement</p>
              </CardContent>
            </Card>
          </div>
        </>
      )}

      {view === "prayers" && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Button variant="ghost" size="icon" onClick={() => setView("main")} className="hover-lift">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-2xl sm:text-3xl font-bold text-liturgical-primary">Prières</h1>
          </div>
          {/* Prayer interface will be implemented here */}
          <p className="text-muted-foreground">Interface des prières en cours de développement...</p>
        </div>
      )}

      {view === "advice" && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Button variant="ghost" size="icon" onClick={() => setView("main")} className="hover-lift">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-2xl sm:text-3xl font-bold text-liturgical-primary">Conseils</h1>
          </div>
          {/* Advice interface will be implemented here */}
          <p className="text-muted-foreground">Interface des conseils en cours de développement...</p>
        </div>
      )}
    </div>
  )
}
