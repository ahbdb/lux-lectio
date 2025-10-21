"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { fetchLiturgicalReadings, type AelfData } from "@/lib/api"

interface LiturgicalContextType {
  currentDate: Date
  liturgicalData: AelfData | null
  liturgicalColor: string
  loading: boolean
  error: string | null
  setCurrentDate: (date: Date) => void
  refreshData: () => void
}

const LiturgicalContext = createContext<LiturgicalContextType | undefined>(undefined)

const DEFAULT_LITURGICAL_DATA: AelfData = {
  informations: {
    date: new Date().toLocaleDateString("fr-CA", { timeZone: "Europe/Paris" }),
    jour_liturgique_nom: "Jour liturgique",
    couleur: "vert",
    temps_liturgique: "ordinaire",
    semaine: "",
    fete: "",
  },
  messes: [],
  lectures: {},
}

export function LiturgicalProvider({ children }: { children: ReactNode }) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [liturgicalData, setLiturgicalData] = useState<AelfData>(DEFAULT_LITURGICAL_DATA)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const liturgicalColor = liturgicalData?.informations?.couleur || "vert"

  const fetchLiturgicalData = async (date: Date) => {
    setLoading(true)
    setError(null)

    try {
      const dateStr = date.toLocaleDateString("fr-CA", { timeZone: "Europe/Paris" })
      console.log("[v0] Chargement des données liturgiques pour:", dateStr)

      const data = await fetchLiturgicalReadings(dateStr)
      console.log("[v0] Données reçues avec succès")
      setLiturgicalData(data)
      setError(null)
    } catch (err) {
      console.error("[v0] Erreur lors du chargement des données AELF:", err)
      setError("Impossible de charger les données liturgiques")
      // Keep the default data so the app can still render
    } finally {
      setLoading(false)
    }
  }

  const refreshData = () => {
    fetchLiturgicalData(currentDate)
  }

  useEffect(() => {
    fetchLiturgicalData(currentDate)
  }, [currentDate])

  useEffect(() => {
    const root = document.documentElement

    root.classList.remove(
      "liturgical-vert",
      "liturgical-violet",
      "liturgical-rouge",
      "liturgical-blanc",
      "liturgical-rose",
      "liturgical-noir",
    )

    root.classList.add(`liturgical-${liturgicalColor}`)

    console.log("[v0] Couleur liturgique appliquée:", liturgicalColor)
  }, [liturgicalColor])

  return (
    <LiturgicalContext.Provider
      value={{
        currentDate,
        liturgicalData,
        liturgicalColor,
        loading,
        error,
        setCurrentDate,
        refreshData,
      }}
    >
      {children}
    </LiturgicalContext.Provider>
  )
}

export function useLiturgical() {
  const context = useContext(LiturgicalContext)
  if (context === undefined) {
    throw new Error("useLiturgical must be used within a LiturgicalProvider")
  }
  return context
}
