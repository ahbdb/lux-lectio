"use client"

import { useState, useMemo } from "react"
import { Search, Church, Heart, BookOpen } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface Prayer {
  id: string
  title: string
  category: string
  content: string
  latin?: string
}

const prayers: Prayer[] = [
  {
    id: "ave-maria",
    title: "Ave Maria (Je vous salue Marie)",
    category: "Prières mariales",
    content:
      "Je vous salue, Marie pleine de grâce ;\nle Seigneur est avec vous.\nVous êtes bénie entre toutes les femmes\net Jésus, le fruit de vos entrailles, est béni.\nSainte Marie, Mère de Dieu,\npriez pour nous pauvres pécheurs,\nmaintenant et à l'heure de notre mort.\nAmen.",
    latin:
      "Ave Maria, gratia plena,\nDominus tecum.\nBenedicta tu in mulieribus,\net benedictus fructus ventris tui, Iesus.\nSancta Maria, Mater Dei,\nora pro nobis peccatoribus,\nnunc et in hora mortis nostrae.\nAmen.",
  },
  {
    id: "pater-noster",
    title: "Pater Noster (Notre Père)",
    category: "Prières fondamentales",
    content:
      "Notre Père, qui es aux cieux,\nque ton nom soit sanctifié,\nque ton règne vienne,\nque ta volonté soit faite sur la terre comme au ciel.\nDonne-nous aujourd'hui notre pain de ce jour.\nPardonne-nous nos offenses,\ncomme nous pardonnons aussi à ceux qui nous ont offensés.\nEt ne nous laisse pas entrer en tentation\nmais délivre-nous du Mal.\nAmen.",
    latin:
      "Pater noster, qui es in caelis,\nsanctificetur nomen tuum.\nAdveniat regnum tuum.\nFiat voluntas tua, sicut in caelo et in terra.\nPanem nostrum quotidianum da nobis hodie,\net dimitte nobis debita nostra,\nsicut et nos dimittimus debitoribus nostris.\nEt ne nos inducas in tentationem,\nsed libera nos a malo.\nAmen.",
  },
  {
    id: "credo",
    title: "Credo (Je crois en Dieu)",
    category: "Prières fondamentales",
    content:
      "Je crois en Dieu, le Père tout-puissant,\ncréateur du ciel et de la terre ;\net en Jésus-Christ, son Fils unique, notre Seigneur,\nqui a été conçu du Saint-Esprit,\nest né de la Vierge Marie,\na souffert sous Ponce Pilate,\na été crucifié, est mort et a été enseveli,\nest descendu aux enfers,\nle troisième jour est ressuscité des morts,\nest monté aux cieux,\nest assis à la droite de Dieu le Père tout-puissant,\nd'où il viendra juger les vivants et les morts.\nJe crois en l'Esprit Saint,\nà la sainte Église catholique,\nà la communion des saints,\nà la rémission des péchés,\nà la résurrection de la chair,\nà la vie éternelle.\nAmen.",
  },
  {
    id: "gloria-patri",
    title: "Gloria Patri (Gloire au Père)",
    category: "Doxologies",
    content:
      "Gloire au Père, et au Fils, et au Saint-Esprit,\ncomme il était au commencement, maintenant et toujours,\net dans les siècles des siècles.\nAmen.",
    latin:
      "Gloria Patri, et Filio, et Spiritui Sancto.\nSicut erat in principio, et nunc, et semper,\nsed libera nos a malo.\nAmen.",
  },
  {
    id: "angelus",
    title: "Angélus",
    category: "Prières mariales",
    content:
      "V. L'ange du Seigneur apporta l'annonce à Marie\nR. Et elle conçut du Saint-Esprit.\nJe vous salue Marie...\n\nV. Voici la Servante du Seigneur\nR. Qu'il me soit fait selon votre parole.\nJe vous salue Marie...\n\nV. Et le Verbe s'est fait chair\nR. Et il a habité parmi nous.\nJe vous salue Marie...\n\nV. Priez pour nous, sainte Mère de Dieu\nR. Afin que nous soyons rendus dignes des promesses du Christ.\n\nPrions : Que ta grâce, Seigneur notre Père, se répande en nos cœurs. Par le message de l'ange, tu nous as fait connaître l'Incarnation de ton Fils bien-aimé, conduis-nous, par sa passion et par sa croix jusqu'à la gloire de la résurrection. Par Jésus, le Christ, notre Seigneur. Amen.",
  },
  {
    id: "regina-caeli",
    title: "Regina Caeli (Reine du Ciel)",
    category: "Prières mariales",
    content:
      "Reine du ciel, réjouis-toi, alléluia\ncar Celui que tu as mérité de porter, alléluia,\nest ressuscité comme il l'a dit, alléluia.\nPrie Dieu pour nous, alléluia.\n\nV. Sois dans la joie et l'allégresse, Vierge Marie, alléluia.\nR. Parce que le Seigneur est vraiment ressuscité, alléluia.\n\nPrions : Dieu qui as donné la joie au monde par la résurrection de ton Fils, notre Seigneur Jésus Christ, accorde-nous, par l'intercession de la Vierge Marie, sa Mère, de parvenir aux joies de la vie éternelle. Par Jésus, le Christ, notre Seigneur. Amen.",
    latin:
      "Regina caeli, laetare, alleluia.\nQuia quem meruisti portare, alleluia.\nResurrexit, sicut dixit, alleluia.\nOra pro nobis Deum, alleluia.",
  },
  {
    id: "salve-regina",
    title: "Salve Regina (Salut, ô Reine)",
    category: "Prières mariales",
    content:
      "Salut, ô Reine, Mère de miséricorde,\nnotre vie, notre douceur, notre espérance, salut !\nEnfants d'Ève, exilés, nous crions vers vous ;\nvers vous nous soupirons,\ngémissant et pleurant dans cette vallée de larmes.\nÔ vous, notre avocate,\ntournez vers nous votre regard miséricordieux.\nEt après cet exil, montrez-nous Jésus,\nle fruit béni de vos entrailles,\nô clémente, ô miséricordieuse, ô douce Vierge Marie.",
    latin:
      "Salve, Regina, Mater misericordiae,\nvita, dulcedo, et spes nostra, salve.\nAd te clamamus exsules filii Hevae,\nAd te suspiramus, gementes et flentes\nin hac lacrimarum valle.\nEia, ergo, advocata nostra, illos tuos\nmisericordes oculos ad nos converte;\nEt Iesum, benedictum fructum ventris tui,\nnobis post hoc exsilium ostende.\nO clemens, O pia, O dulcis Virgo Maria.",
  },
  {
    id: "memorare",
    title: "Memorare (Souvenez-vous)",
    category: "Prières mariales",
    content:
      "Souvenez-vous, ô très miséricordieuse Vierge Marie,\nqu'on n'a jamais entendu dire\nqu'aucun de ceux qui ont eu recours à votre protection,\nimploré votre assistance ou réclamé votre secours,\nait été abandonné.\nAnimé d'une pareille confiance,\nô Vierge des vierges, ô ma Mère,\nje viens à vous, et, gémissant sous le poids de mes péchés,\nje me prosterne à vos pieds.\nÔ Mère du Verbe incarné,\nne méprisez pas mes prières,\nmais écoutez-les favorablement et daignez les exaucer.\nAmen.",
  },
  {
    id: "acte-contrition",
    title: "Acte de contrition",
    category: "Prières de pénitence",
    content:
      "Mon Dieu, j'ai un très grand regret de vous avoir offensé,\nparce que vous êtes infiniment bon, infiniment aimable,\net que le péché vous déplaît.\nJe prends la ferme résolution,\navec le secours de votre sainte grâce,\nde ne plus vous offenser et de faire pénitence.\nAmen.",
  },
  {
    id: "acte-foi",
    title: "Acte de foi",
    category: "Actes théologaux",
    content:
      "Mon Dieu, je crois fermement toutes les vérités que vous avez révélées,\net que vous nous enseignez par votre Église,\nparce que vous ne pouvez ni vous tromper, ni nous tromper.\nAmen.",
  },
  {
    id: "acte-esperance",
    title: "Acte d'espérance",
    category: "Actes théologaux",
    content:
      "Mon Dieu, j'espère avec une ferme confiance\nque vous me donnerez, par les mérites de Jésus-Christ,\nvotre grâce en ce monde et, si j'observe vos commandements,\nle bonheur éternel dans l'autre,\nparce que vous l'avez promis et que vous êtes fidèle dans vos promesses.\nAmen.",
  },
  {
    id: "acte-charite",
    title: "Acte de charité",
    category: "Actes théologaux",
    content:
      "Mon Dieu, je vous aime de tout mon cœur et par-dessus toute chose,\nparce que vous êtes infiniment bon et infiniment aimable,\net j'aime mon prochain comme moi-même pour l'amour de vous.\nAmen.",
  },
  {
    id: "anima-christi",
    title: "Anima Christi (Âme du Christ)",
    category: "Prières eucharistiques",
    content:
      "Âme du Christ, sanctifie-moi.\nCorps du Christ, sauve-moi.\nSang du Christ, enivre-moi.\nEau du côté du Christ, lave-moi.\nPassion du Christ, fortifie-moi.\nÔ bon Jésus, exauce-moi.\nDans tes blessures, cache-moi.\nNe permets pas que je sois séparé de toi.\nDe l'ennemi, défends-moi.\nÀ ma mort, appelle-moi.\nOrdonne-moi de venir à toi,\npour qu'avec tes saints je te loue\ndans les siècles des siècles.\nAmen.",
    latin:
      "Anima Christi, sanctifica me.\nCorpus Christi, salva me.\nSanguis Christi, inebria me.\nAqua lateris Christi, lava me.\nPassio Christi, conforta me.\nO bone Iesu, exaudi me.\nIntra tua vulnera absconde me.\nNe permittas me separari a te.\nAb hoste maligno defende me.\nIn hora mortis meae voca me.\nEt iube me venire ad te,\nut cum Sanctis tuis laudem te\nin saecula saeculorum.\nAmen.",
  },
  {
    id: "priere-saint-michel",
    title: "Prière à Saint Michel Archange",
    category: "Prières aux saints",
    content:
      "Saint Michel Archange, défendez-nous dans le combat ;\nsoyez notre secours contre la malice et les embûches du démon.\nQue Dieu lui fasse sentir son empire, nous vous en supplions.\nEt vous, Prince de la Milice Céleste,\npar la vertu divine, refoulez en enfer\nSatan et les autres esprits mauvais\nqui sont répandus dans le monde pour la perte des âmes.\nAmen.",
  },
  {
    id: "priere-ange-gardien",
    title: "Prière à l'Ange Gardien",
    category: "Prières aux anges",
    content:
      "Ange de Dieu, qui êtes mon gardien,\net à la garde de qui la bonté divine m'a confié,\néclairez-moi, gardez-moi, dirigez-moi et gouvernez-moi.\nAmen.",
  },
  {
    id: "magnificat",
    title: "Magnificat (Cantique de Marie)",
    category: "Cantiques bibliques",
    content:
      "Mon âme exalte le Seigneur,\nexulte mon esprit en Dieu, mon Sauveur !\nIl s'est penché sur son humble servante ;\ndésormais tous les âges me diront bienheureuse.\nLe Puissant fit pour moi des merveilles ;\nSaint est son nom !\nSon amour s'étend d'âge en âge\nsur ceux qui le craignent.\nDéployant la force de son bras, il disperse les superbes.\nIl renverse les puissants de leurs trônes, il élève les humbles.\nIl comble de biens les affamés, renvoie les riches les mains vides.\nIl relève Israël son serviteur, il se souvient de son amour,\nde la promesse faite à nos pères, en faveur d'Abraham et sa descendance à jamais.\nGloire au Père, et au Fils, et au Saint-Esprit,\nau Dieu qui est, qui était, et qui vient, pour les siècles des siècles. Amen.",
  },
  {
    id: "benedictus",
    title: "Benedictus (Cantique de Zacharie)",
    category: "Cantiques bibliques",
    content:
      "Béni soit le Seigneur, le Dieu d'Israël,\nqui visite et rachète son peuple.\nIl a fait surgir la force qui nous sauve\ndans la maison de David, son serviteur,\ncomme il l'avait dit par la bouche des saints,\npar ses prophètes, depuis les temps anciens :\nsalut qui nous arrache à l'ennemi,\nà la main de tous nos oppresseurs,\namour qu'il montre envers nos pères,\nmémoire de son alliance sainte,\nserment juré à notre père Abraham\nde nous rendre sans crainte,\nso que, délivrés de la main des ennemis,\nnous le servions dans la justice et la sainteté,\nen sa présence, tout au long de nos jours.\nEt toi, petit enfant, tu seras appelé prophète du Très-Haut :\ntu marcheras devant, à la face du Seigneur,\net tu prépareras ses chemins\npour donner à son peuple de connaître le salut\npar la rémission de ses péchés,\ngrâce à la tendresse, à l'amour de notre Dieu,\nquand nous visite l'astre d'en haut,\npour illuminer ceux qui habitent les ténèbres et l'ombre de la mort,\npour conduire nos pas au chemin de la paix.\nGloire au Père, et au Fils, et au Saint-Esprit,\nau Dieu qui est, qui était, et qui vient, pour les siècles des siècles. Amen.",
  },
]

export default function PrayersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedPrayer, setSelectedPrayer] = useState<Prayer | null>(null)
  const [showLatin, setShowLatin] = useState(false)

  const categories = useMemo(() => {
    const cats = new Set(prayers.map((p) => p.category))
    return Array.from(cats).sort()
  }, [])

  const filteredPrayers = useMemo(() => {
    return prayers
      .filter((prayer) => {
        const matchesSearch =
          searchQuery === "" ||
          prayer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          prayer.content.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesCategory = !selectedCategory || prayer.category === selectedCategory
        return matchesSearch && matchesCategory
      })
      .sort((a, b) => a.title.localeCompare(b.title))
  }, [searchQuery, selectedCategory])

  return (
    <div className="h-full overflow-y-auto custom-scrollbar p-3 sm:p-4 md:p-6 max-w-7xl mx-auto">
      <div className="mb-4 sm:mb-6 animate-slide-in-right">
        <h1 className="text-2xl sm:text-3xl font-bold text-liturgical-primary mb-2 flex items-center gap-2">
          <Church className="h-6 w-6 sm:h-8 sm:w-8" />
          Prières de l'Église
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Collection des prières traditionnelles de l'Église catholique
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Panneau de navigation */}
        <div className="lg:col-span-1 space-y-3 sm:space-y-4 animate-slide-in-left">
          {/* Recherche */}
          <Card className="liturgical-card hover-lift">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="flex items-center text-liturgical-primary text-base sm:text-lg">
                <Search className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                Rechercher
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <Input
                placeholder="Rechercher une prière..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="text-sm sm:text-base"
              />
            </CardContent>
          </Card>

          {/* Catégories */}
          <Card className="liturgical-card hover-lift">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="flex items-center text-liturgical-primary text-base sm:text-lg">
                <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                Catégories
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-1 max-h-64 overflow-y-auto custom-scrollbar">
                <Button
                  variant={selectedCategory === null ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setSelectedCategory(null)}
                  className="w-full justify-start text-xs hover-lift"
                >
                  Toutes les prières
                </Button>
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="w-full justify-start text-xs hover-lift"
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Statistiques */}
          <Card className="liturgical-card hover-lift">
            <CardContent className="p-4">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-liturgical-primary/20 text-liturgical-primary text-xs">
                  {prayers.length} prières
                </Badge>
                <Badge variant="secondary" className="bg-liturgical-primary/20 text-liturgical-primary text-xs">
                  {categories.length} catégories
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Liste des prières */}
        <div className="lg:col-span-2 space-y-3 sm:space-y-4 animate-slide-in-right">
          {!selectedPrayer ? (
            <>
              <div className="text-sm text-muted-foreground mb-2">
                {filteredPrayers.length} prière{filteredPrayers.length > 1 ? "s" : ""} trouvée
                {filteredPrayers.length > 1 ? "s" : ""}
              </div>
              <div className="grid grid-cols-1 gap-3 sm:gap-4 max-h-[calc(100vh-16rem)] overflow-y-auto custom-scrollbar pr-2">
                {filteredPrayers.map((prayer) => (
                  <Card
                    key={prayer.id}
                    className="liturgical-card hover-lift cursor-pointer transition-all"
                    onClick={() => setSelectedPrayer(prayer)}
                  >
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base sm:text-lg text-liturgical-primary flex items-start justify-between">
                        <span className="flex-1">{prayer.title}</span>
                        <Heart className="h-4 w-4 text-liturgical-primary flex-shrink-0 ml-2" />
                      </CardTitle>
                      <Badge
                        variant="secondary"
                        className="bg-liturgical-primary/20 text-liturgical-primary text-xs w-fit"
                      >
                        {prayer.category}
                      </Badge>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">
                        {prayer.content.split("\n")[0]}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          ) : (
            <Card className="liturgical-card hover-lift max-h-[calc(100vh-12rem)] overflow-y-auto custom-scrollbar">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <CardTitle className="text-xl sm:text-2xl text-liturgical-primary flex-1">
                    {selectedPrayer.title}
                  </CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedPrayer(null)} className="flex-shrink-0">
                    ← Retour
                  </Button>
                </div>
                <Badge variant="secondary" className="bg-liturgical-primary/20 text-liturgical-primary text-xs w-fit">
                  {selectedPrayer.category}
                </Badge>
              </CardHeader>
              <CardContent>
                {selectedPrayer.latin && (
                  <div className="mb-4">
                    <Button variant="outline" size="sm" onClick={() => setShowLatin(!showLatin)} className="text-xs">
                      {showLatin ? "Voir en français" : "Voir en latin"}
                    </Button>
                  </div>
                )}
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <pre className="whitespace-pre-wrap font-sans text-sm sm:text-base leading-relaxed">
                    {showLatin && selectedPrayer.latin ? selectedPrayer.latin : selectedPrayer.content}
                  </pre>
                </div>
              </CardContent>
            </Card>
          )}

          {filteredPrayers.length === 0 && (
            <Card className="liturgical-card">
              <CardContent className="p-6 sm:p-8 text-center">
                <Search className="h-12 w-12 sm:h-16 sm:w-16 text-liturgical-primary mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">Aucune prière trouvée pour votre recherche.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
