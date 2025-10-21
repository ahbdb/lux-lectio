"use client"

import { useState } from "react"
import { ArrowLeft, Users, Crown, BookOpen } from "lucide-react"
import {
  churchFathers,
  popes,
  magisteriumDocs,
  type ChurchFather,
  type Pope,
  type MagisteriumDoc,
} from "@/lib/traditions-data"

type View = "main" | "fathers" | "father-detail" | "popes" | "pope-detail" | "magisterium" | "magisterium-detail"

export default function TraditionsPage() {
  const [view, setView] = useState<View>("main")
  const [selectedFather, setSelectedFather] = useState<ChurchFather | null>(null)
  const [selectedPope, setSelectedPope] = useState<Pope | null>(null)
  const [selectedDoc, setSelectedDoc] = useState<MagisteriumDoc | null>(null)

  const renderHeader = (title: string, onBack?: () => void) => (
    <div className="flex items-center gap-4 mb-6">
      {onBack && (
        <button onClick={onBack} className="p-2 hover:bg-accent rounded-lg transition-colors" aria-label="Retour">
          <ArrowLeft className="w-5 h-5" />
        </button>
      )}
      <h1 className="text-3xl font-bold text-foreground">{title}</h1>
    </div>
  )

  if (view === "main") {
    return (
      <div className="container mx-auto p-6 max-w-6xl h-full overflow-y-auto custom-scrollbar">
        {renderHeader("Traditions et Magistères")}
        <div className="grid md:grid-cols-3 gap-6">
          <button
            onClick={() => setView("fathers")}
            className="group p-8 bg-card hover:bg-accent border-2 border-border rounded-xl transition-all hover:scale-105 hover:shadow-lg"
          >
            <Users className="w-16 h-16 mx-auto mb-4 text-blue-500 group-hover:text-blue-600" />
            <h2 className="text-2xl font-bold mb-2">Pères de l'Église</h2>
            <p className="text-muted-foreground">{churchFathers.length} Pères et Docteurs</p>
          </button>
          <button
            onClick={() => setView("popes")}
            className="group p-8 bg-card hover:bg-accent border-2 border-border rounded-xl transition-all hover:scale-105 hover:shadow-lg"
          >
            <Crown className="w-16 h-16 mx-auto mb-4 text-amber-500 group-hover:text-amber-600" />
            <h2 className="text-2xl font-bold mb-2">Papes</h2>
            <p className="text-muted-foreground">{popes.length} Souverains Pontifes</p>
          </button>
          <button
            onClick={() => setView("magisterium")}
            className="group p-8 bg-card hover:bg-accent border-2 border-border rounded-xl transition-all hover:scale-105 hover:shadow-lg"
          >
            <BookOpen className="w-16 h-16 mx-auto mb-4 text-green-500 group-hover:text-green-600" />
            <h2 className="text-2xl font-bold mb-2">Magistère</h2>
            <p className="text-muted-foreground">{magisteriumDocs.length} Documents</p>
          </button>
        </div>
      </div>
    )
  }

  if (view === "fathers") {
    return (
      <div className="container mx-auto p-6 max-w-6xl h-full overflow-y-auto custom-scrollbar">
        {renderHeader("Pères de l'Église", () => setView("main"))}
        <div className="grid md:grid-cols-2 gap-6">
          {churchFathers.map((father) => (
            <button
              key={father.id}
              onClick={() => {
                setSelectedFather(father)
                setView("father-detail")
              }}
              className="text-left p-6 bg-card hover:bg-accent border border-border rounded-xl transition-all hover:shadow-lg"
            >
              <h3 className="text-xl font-bold mb-2">{father.name}</h3>
              <div className="text-sm text-muted-foreground mb-2">{father.period}</div>
              <div className="text-sm font-medium text-primary mb-3">{father.title}</div>
              <p className="text-sm line-clamp-3">{father.biography}</p>
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (view === "father-detail" && selectedFather) {
    return (
      <div className="container mx-auto p-6 max-w-4xl h-full overflow-y-auto custom-scrollbar">
        {renderHeader(selectedFather.name, () => setView("fathers"))}

        <div className="space-y-6">
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="text-sm text-muted-foreground mb-2">{selectedFather.period}</div>
            <div className="text-lg font-medium text-primary mb-4">{selectedFather.title}</div>
            <p className="text-base leading-relaxed">{selectedFather.biography}</p>
          </div>

          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4">Enseignements Principaux</h3>
            <ul className="space-y-2">
              {selectedFather.teachings.map((teaching, index) => (
                <li key={index} className="flex gap-3">
                  <span className="text-primary mt-1">•</span>
                  <span>{teaching}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4">Citations Célèbres</h3>
            <div className="space-y-4">
              {selectedFather.famousQuotes.map((quote, index) => (
                <blockquote key={index} className="border-l-4 border-primary pl-4 italic">
                  "{quote}"
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (view === "popes") {
    return (
      <div className="container mx-auto p-6 max-w-6xl h-full overflow-y-auto custom-scrollbar">
        {renderHeader("Souverains Pontifes", () => setView("main"))}
        <div className="grid md:grid-cols-2 gap-6">
          {popes.map((pope) => (
            <button
              key={pope.id}
              onClick={() => {
                setSelectedPope(pope)
                setView("pope-detail")
              }}
              className="text-left p-6 bg-card hover:bg-accent border border-border rounded-xl transition-all hover:shadow-lg"
            >
              <h3 className="text-xl font-bold mb-2">{pope.name}</h3>
              <div className="text-sm text-muted-foreground mb-2">{pope.period}</div>
              <div className="text-sm font-medium text-amber-600 mb-3">{pope.title}</div>
              <p className="text-sm line-clamp-3">{pope.biography}</p>
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (view === "pope-detail" && selectedPope) {
    return (
      <div className="container mx-auto p-6 max-w-4xl h-full overflow-y-auto custom-scrollbar">
        {renderHeader(selectedPope.name, () => setView("popes"))}

        <div className="space-y-6">
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="text-sm text-muted-foreground mb-2">{selectedPope.period}</div>
            <div className="text-lg font-medium text-amber-600 mb-4">{selectedPope.title}</div>
            <p className="text-base leading-relaxed">{selectedPope.biography}</p>
          </div>

          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4">Contributions Majeures</h3>
            <ul className="space-y-2">
              {selectedPope.majorContributions.map((contribution, index) => (
                <li key={index} className="flex gap-3">
                  <span className="text-amber-600 mt-1">•</span>
                  <span>{contribution}</span>
                </li>
              ))}
            </ul>
          </div>

          {selectedPope.encyclicals && selectedPope.encyclicals.length > 0 && (
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">Encycliques Principales</h3>
              <ul className="space-y-3">
                {selectedPope.encyclicals.map((encyclical, index) => (
                  <li key={index} className="text-sm">
                    {encyclical}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    )
  }

  if (view === "magisterium") {
    return (
      <div className="container mx-auto p-6 max-w-6xl h-full overflow-y-auto custom-scrollbar">
        {renderHeader("Documents du Magistère", () => setView("main"))}
        <div className="space-y-4">
          {magisteriumDocs.map((doc) => (
            <button
              key={doc.id}
              onClick={() => {
                setSelectedDoc(doc)
                setView("magisterium-detail")
              }}
              className="w-full text-left p-6 bg-card hover:bg-accent border border-border rounded-xl transition-all hover:shadow-lg"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold">{doc.title}</h3>
                <span className="text-xs bg-green-500/20 text-green-700 dark:text-green-400 px-2 py-1 rounded">
                  {doc.type}
                </span>
              </div>
              <div className="text-sm text-muted-foreground mb-3">
                {doc.author} • {doc.date}
              </div>
              <p className="text-sm line-clamp-2">{doc.summary}</p>
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (view === "magisterium-detail" && selectedDoc) {
    return (
      <div className="container mx-auto p-6 max-w-4xl h-full overflow-y-auto custom-scrollbar">
        {renderHeader(selectedDoc.title, () => setView("magisterium"))}

        <div className="space-y-6">
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex gap-4 mb-4">
              <span className="text-sm bg-green-500/20 text-green-700 dark:text-green-400 px-3 py-1 rounded">
                {selectedDoc.type}
              </span>
              <span className="text-sm text-muted-foreground">{selectedDoc.date}</span>
            </div>
            <div className="text-sm font-medium text-muted-foreground mb-4">{selectedDoc.author}</div>
            <p className="text-base leading-relaxed">{selectedDoc.summary}</p>
          </div>

          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4">Points Clés</h3>
            <ul className="space-y-3">
              {selectedDoc.keyPoints.map((point, index) => (
                <li key={index} className="flex gap-3">
                  <span className="text-green-600 mt-1">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }

  return null
}
