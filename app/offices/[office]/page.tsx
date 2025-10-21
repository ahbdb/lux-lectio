"use client"
import { useEffect, useState } from "react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RefreshCw, ChevronDown } from "lucide-react"
import { ReadingCard } from "@/components/reading-card-new"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const officeLabels: Record<string, string> = {
  lectures: "Office des lectures",
  laudes: "Laudes",
  tierce: "Tierce",
  sexte: "Sexte",
  none: "None",
  vepres: "Vêpres",
  complies: "Complies",
}

const officeEmojis: Record<string, string> = {
  lectures: "📖",
  laudes: "🌅",
  tierce: "☀️",
  sexte: "🌞",
  none: "🌤️",
  vepres: "🌆",
  complies: "🌙",
}

export default function OfficePage({ params }: { params: { office: string } }) {
  const { office } = params
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [tab, setTab] = useState("0")

  useEffect(() => {
    setLoading(true)
    setError(null)
    fetch(`/api/aelf/offices?office=${office}&date=${new Date().toISOString().slice(0, 10)}`)
      .then(async (res) => {
        if (!res.ok) throw new Error((await res.json()).error || res.statusText)
        return res.json()
      })
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [office])

  const sections = data?.office
    ? Object.keys(data.office)
        .map((key) => {
          const content = data.office[key]
          if (!content) return null

          // Skip antiennes as separate sections - they'll be integrated into psalms
          if (key.toLowerCase().includes("antienne")) return null

          const titre = content.titre || key
          const contenu = typeof content === "string" ? content : content.texte || content.contenu || ""
          const reference = content.reference || content.ref
          if (!contenu?.trim()) return null
          const type = content.type || key

          // Find corresponding antienne for psalms/cantiques
          let antienneText = null
          if (
            type === "psaume" ||
            type === "cantique" ||
            key.toLowerCase().includes("psaume") ||
            key.toLowerCase().includes("cantique")
          ) {
            // Look for antienne with similar key name
            const antienneKey = Object.keys(data.office).find(
              (k) =>
                k.toLowerCase().includes("antienne") &&
                (k.includes(key) || key.includes(k.replace("antienne", "").replace("_", ""))),
            )
            if (antienneKey && data.office[antienneKey]) {
              const antienneContent = data.office[antienneKey]
              antienneText =
                typeof antienneContent === "string"
                  ? antienneContent
                  : antienneContent.texte || antienneContent.contenu || ""
            }
          }

          return {
            key,
            label: titre,
            type,
            content: { titre, contenu, reference },
            antienneText,
          }
        })
        .filter(Boolean)
    : []

  // Liturgical color styling (same as masses page)
  const color = data?.informations?.couleur || "violet"
  const getAccentStyles = (color: string) => {
    const colorMap: Record<string, { bg: string; border: string; hover: string; active: string }> = {
      violet: {
        bg: "bg-purple-100 dark:bg-purple-900",
        border: "border-purple-500",
        hover: "hover:bg-purple-200 hover:text-purple-900",
        active: "data-[state=active]:bg-purple-500 data-[state=active]:text-white",
      },
      vert: {
        bg: "bg-green-100 dark:bg-green-900",
        border: "border-green-500",
        hover: "hover:bg-green-200 hover:text-green-900",
        active: "data-[state=active]:bg-green-500 data-[state=active]:text-white",
      },
      rouge: {
        bg: "bg-red-100 dark:bg-red-900",
        border: "border-red-500",
        hover: "hover:bg-red-200 hover:text-red-900",
        active: "data-[state=active]:bg-red-500 data-[state=active]:text-white",
      },
      blanc: {
        bg: "bg-gray-100 dark:bg-gray-900",
        border: "border-gray-500",
        hover: "hover:bg-gray-200 hover:text-gray-900",
        active: "data-[state=active]:bg-gray-500 data-[state=active]:text-white",
      },
      rose: {
        bg: "bg-pink-100 dark:bg-pink-900",
        border: "border-pink-500",
        hover: "hover:bg-pink-200 hover:text-pink-900",
        active: "data-[state=active]:bg-pink-500 data-[state=active]:text-white",
      },
      noir: {
        bg: "bg-neutral-100 dark:bg-neutral-900",
        border: "border-neutral-500",
        hover: "hover:bg-neutral-200 hover:text-neutral-900",
        active: "data-[state=active]:bg-neutral-500 data-[state=active]:text-white",
      },
    }
    return colorMap[color] || colorMap.violet
  }

  const accentStyles = getAccentStyles(color)
  const bgColorMap: Record<string, string> = {
    violet: "bg-purple-100 dark:bg-purple-900",
    vert: "bg-green-100 dark:bg-green-900",
    rouge: "bg-red-100 dark:bg-red-900",
    blanc: "bg-gray-100 dark:bg-gray-900",
    rose: "bg-pink-100 dark:bg-pink-900",
    noir: "bg-black text-white",
  }
  const bgColor = bgColorMap[color] || "bg-purple-100 dark:bg-purple-900"

  return (
    <div
      className={`h-full overflow-y-auto custom-scrollbar p-3 sm:p-4 md:p-6 max-w-4xl mx-auto transition-colors duration-300 ${bgColor}`}
    >
      {/* Header with office name */}
      <div className="mb-4 sm:mb-6 text-center">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-100 flex items-center justify-center gap-2">
          <span className="text-3xl">{officeEmojis[office] || "📿"}</span>
          {officeLabels[office] || office}
        </h1>
        {data?.informations?.jour_liturgique_nom && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{data.informations.jour_liturgique_nom}</p>
        )}
      </div>

      {loading && (
        <Card className="liturgical-card">
          <CardContent className="p-6 sm:p-8 text-center">
            <p className="text-muted-foreground">Chargement...</p>
          </CardContent>
        </Card>
      )}

      {error && (
        <Card className="liturgical-card">
          <CardContent className="p-6 sm:p-8 text-center">
            <p className="text-red-600 dark:text-red-400">{error}</p>
            <Button
              onClick={() => window.location.reload()}
              variant="outline"
              className={`mt-4 ${accentStyles.border}`}
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Réessayer
            </Button>
          </CardContent>
        </Card>
      )}

      {!loading && !error && sections.length > 0 && (
        <>
          {/* Use dropdown for 2 sections, tabs for more */}
          {sections.length === 2 ? (
            <div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className={`mb-4 w-full justify-between text-sm sm:text-base ${accentStyles.bg} ${accentStyles.border} ${accentStyles.hover}`}
                  >
                    <span className="truncate">{sections[Number.parseInt(tab)]?.label || "Section"}</span>
                    <ChevronDown className="h-4 w-4 opacity-50 flex-shrink-0" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full min-w-[200px]">
                  {sections.map((section, idx) => (
                    <DropdownMenuItem key={idx} onClick={() => setTab(String(idx))} className="cursor-pointer">
                      {section.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <div className="animate-slide-in-right">
                <ReadingCard
                  reading={sections[Number.parseInt(tab)].content}
                  type={sections[Number.parseInt(tab)].type as any}
                  antienneText={sections[Number.parseInt(tab)].antienneText}
                  className="animate-slide-in-right"
                />
              </div>
            </div>
          ) : (
            <Tabs value={tab} onValueChange={setTab}>
              <div className="w-full max-w-full overflow-hidden mb-4">
                <TabsList
                  className={`w-full max-w-none rounded-lg shadow ${accentStyles.bg} ${accentStyles.border} flex p-1 transition-all gap-1 sm:gap-2`}
                  style={{
                    overflowX: "auto",
                    scrollbarWidth: "thin",
                    WebkitOverflowScrolling: "touch",
                    scrollBehavior: "smooth",
                    minWidth: "max-content",
                  }}
                >
                  {sections.map((section, idx) => (
                    <TabsTrigger
                      key={idx}
                      value={String(idx)}
                      className={`px-3 sm:px-4 py-2 rounded-lg font-semibold transition-all duration-300 whitespace-nowrap flex-shrink-0 min-w-fit text-xs sm:text-sm
                        ${accentStyles.active} ${accentStyles.hover}
                        data-[state=active]:shadow-lg data-[state=active]:scale-105`}
                    >
                      <span className="hidden xs:inline sm:inline">{section.label}</span>
                      <span className="xs:hidden sm:hidden">{section.label.split(" ")[0]}</span>
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
              <div className="animate-slide-in-right">
                <ReadingCard
                  reading={sections[Number.parseInt(tab)].content}
                  type={sections[Number.parseInt(tab)].type as any}
                  antienneText={sections[Number.parseInt(tab)].antienneText}
                  className="animate-slide-in-right"
                />
              </div>
            </Tabs>
          )}
        </>
      )}

      {!loading && !error && sections.length === 0 && (
        <Card className="liturgical-card">
          <CardContent className="p-6 sm:p-8 text-center">
            <p className="text-muted-foreground">Aucune section disponible pour cet office.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
