"use client"

import { useState, useEffect, useMemo } from "react"
import { Search, Book, Star, ChevronLeft, ChevronRight, ArrowLeft, BookOpen } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface BibleBook {
  id: string
  name: string
  chapters: number
  testament: "AT" | "NT"
}

interface BibleVerse {
  book: string
  chapter: number
  verse: number
  text: string
}

// Liste complète des livres (ne pas modifier)

export default function Page() {
  const allBibleBooks: BibleBook[] = [
    // Ancien Testament
    { id: "gn", name: "Genèse", chapters: 50, testament: "AT" },
    { id: "ex", name: "Exode", chapters: 40, testament: "AT" },
    { id: "lv", name: "Lévitique", chapters: 27, testament: "AT" },
    { id: "nb", name: "Nombres", chapters: 36, testament: "AT" },
    { id: "dt", name: "Deutéronome", chapters: 34, testament: "AT" },
    { id: "jos", name: "Josué", chapters: 24, testament: "AT" },
    { id: "jg", name: "Juges", chapters: 21, testament: "AT" },
    { id: "rt", name: "Ruth", chapters: 4, testament: "AT" },
    { id: "1s", name: "1 Samuel", chapters: 31, testament: "AT" },
    { id: "2s", name: "2 Samuel", chapters: 24, testament: "AT" },
    { id: "1r", name: "1 Rois", chapters: 22, testament: "AT" },
    { id: "2r", name: "2 Rois", chapters: 25, testament: "AT" },
    { id: "1ch", name: "1 Chroniques", chapters: 29, testament: "AT" },
    { id: "2ch", name: "2 Chroniques", chapters: 36, testament: "AT" },
    { id: "esd", name: "Esdras", chapters: 10, testament: "AT" },
    { id: "ne", name: "Néhémie", chapters: 13, testament: "AT" },
    { id: "tb", name: "Tobie", chapters: 14, testament: "AT" },
    { id: "jdt", name: "Judith", chapters: 16, testament: "AT" },
    { id: "es", name: "Esther", chapters: 16, testament: "AT" },
    { id: "job", name: "Job", chapters: 42, testament: "AT" },
    { id: "ps", name: "Psaumes", chapters: 150, testament: "AT" },
    { id: "pr", name: "Proverbes", chapters: 31, testament: "AT" },
    { id: "ec", name: "Ecclésiaste", chapters: 12, testament: "AT" },
    { id: "ct", name: "Cantique des Cantiques", chapters: 8, testament: "AT" },
    { id: "sag", name: "Sagesse", chapters: 19, testament: "AT" },
    { id: "sir", name: "Siracide", chapters: 51, testament: "AT" },
    { id: "is", name: "Isaïe", chapters: 66, testament: "AT" },
    { id: "jr", name: "Jérémie", chapters: 52, testament: "AT" },
    { id: "lm", name: "Lamentations", chapters: 5, testament: "AT" },
    { id: "ba", name: "Baruch", chapters: 6, testament: "AT" },
    { id: "ez", name: "Ézéchiel", chapters: 48, testament: "AT" },
    { id: "dn", name: "Daniel", chapters: 14, testament: "AT" },
    { id: "os", name: "Osée", chapters: 14, testament: "AT" },
    { id: "jl", name: "Joël", chapters: 4, testament: "AT" },
    { id: "am", name: "Amos", chapters: 9, testament: "AT" },
    { id: "ab", name: "Abdias", chapters: 1, testament: "AT" },
    { id: "jon", name: "Jonas", chapters: 4, testament: "AT" },
    { id: "mi", name: "Michée", chapters: 7, testament: "AT" },
    { id: "na", name: "Nahum", chapters: 3, testament: "AT" },
    { id: "ha", name: "Habacuc", chapters: 3, testament: "AT" },
    { id: "so", name: "Sophonie", chapters: 3, testament: "AT" },
    { id: "ag", name: "Aggée", chapters: 2, testament: "AT" },
    { id: "za", name: "Zacharie", chapters: 14, testament: "AT" },
    { id: "ml", name: "Malachie", chapters: 3, testament: "AT" },
    { id: "1m", name: "1 Maccabées", chapters: 16, testament: "AT" },
    { id: "2m", name: "2 Maccabées", chapters: 15, testament: "AT" },
    // Nouveau Testament (inchangé)
    // ... (ajoutez tous les autres livres ici)
    { id: "mt", name: "Matthieu", chapters: 28, testament: "NT" },
    { id: "mc", name: "Marc", chapters: 16, testament: "NT" },
    { id: "lc", name: "Luc", chapters: 24, testament: "NT" },
    { id: "jn", name: "Jean", chapters: 21, testament: "NT" },
    { id: "ac", name: "Actes", chapters: 28, testament: "NT" },
    { id: "rm", name: "Romains", chapters: 16, testament: "NT" },
    { id: "1co", name: "1 Corinthiens", chapters: 16, testament: "NT" },
    { id: "2co", name: "2 Corinthiens", chapters: 13, testament: "NT" },
    { id: "ga", name: "Galates", chapters: 6, testament: "NT" },
    { id: "ep", name: "Éphésiens", chapters: 6, testament: "NT" },
    { id: "ph", name: "Philippiens", chapters: 4, testament: "NT" },
    { id: "col", name: "Colossiens", chapters: 4, testament: "NT" },
    { id: "1th", name: "1 Thessaloniciens", chapters: 5, testament: "NT" },
    { id: "2th", name: "2 Thessaloniciens", chapters: 3, testament: "NT" },
    { id: "1tm", name: "1 Timothée", chapters: 6, testament: "NT" },
    { id: "2tm", name: "2 Timothée", chapters: 4, testament: "NT" },
    { id: "tt", name: "Tite", chapters: 3, testament: "NT" },
    { id: "phm", name: "Philémon", chapters: 1, testament: "NT" },
    { id: "he", name: "Hébreux", chapters: 13, testament: "NT" },
    { id: "jc", name: "Jacques", chapters: 5, testament: "NT" },
    { id: "1jn", name: "1 Jean", chapters: 5, testament: "NT" },
    { id: "2jn", name: "2 Jean", chapters: 1, testament: "NT" },
    { id: "3jn", name: "3 Jean", chapters: 1, testament: "NT" },
    { id: "jude", name: "Jude", chapters: 1, testament: "NT" },
    { id: "ap", name: "Apocalypse", chapters: 22, testament: "NT" },
  ]

  const [view, setView] = useState<"list" | "book">("list")
  const [selectedBook, setSelectedBook] = useState<BibleBook | null>(null)
  const [selectedChapter, setSelectedChapter] = useState<number>(1)
  const [searchQuery, setSearchQuery] = useState("")
  const [chapterVerses, setChapterVerses] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [bookmarks, setBookmarks] = useState<string[]>([])
  // Liste dynamique des fichiers JSON présents dans /public/bible (générée côté client)
  const [availableFiles, setAvailableFiles] = useState<string[]>([])
  useEffect(() => {
    // On ne peut pas lister les fichiers côté client, donc on hardcode la liste générée côté serveur (voir scripts ou build)
    setAvailableFiles([
      "Genesis.json",
      "Exodus.json",
      "Leviticus.json",
      "Numbers.json",
      "Deuteronomy.json",
      "Joshua.json",
      "Judges.json",
      "Ruth.json",
      "I_Samuel.json",
      "II_Samuel.json",
      "I_Kings.json",
      "II_Kings.json",
      "I_Chronicles.json",
      "II_Chronicles.json",
      "Ezra.json",
      "Nehemiah.json",
      "Tobit.json",
      "Judith.json",
      "Esther.json",
      "Job.json",
      "Psalms.json",
      "Proverbs.json",
      "Ecclesiastes.json",
      "Song_of_Solomon.json",
      "Wisdom.json",
      "Sirach.json",
      "Isaiah.json",
      "Jeremiah.json",
      "Lamentations.json",
      "Baruch.json",
      "Ezekiel.json",
      "Daniel.json",
      "Hosea.json",
      "Joel.json",
      "Amos.json",
      "Obadiah.json",
      "Jonah.json",
      "Micah.json",
      "Nahum.json",
      "Habakkuk.json",
      "Zephaniah.json",
      "Haggai.json",
      "Zechariah.json",
      "Malachi.json",
      "Matthew.json",
      "Mark.json",
      "Luke.json",
      "John.json",
      "Acts.json",
      "Romans.json",
      "I_Corinthians.json",
      "II_Corinthians.json",
      "Galatians.json",
      "Ephesians.json",
      "Philippians.json",
      "Colossians.json",
      "I_Thessalonians.json",
      "II_Thessalonians.json",
      "I_Timothy.json",
      "II_Timothy.json",
      "Titus.json",
      "Philemon.json",
      "Hebrews.json",
      "James.json",
      "I_Peter.json",
      "II_Peter.json",
      "I_John.json",
      "II_John.json",
      "III_John.json",
      "Jude.json",
      "Revelation_of_John.json",
      "I_Maccabees.json",
      "II_Maccabees.json",
    ])
  }, [])
  // Mapping complet pour tous les livres, y compris deutérocanoniques
  const fileMap: { [key: string]: string } = {
    gn: "Genesis.json",
    ex: "Exodus.json",
    lv: "Leviticus.json",
    nb: "Numbers.json",
    dt: "Deuteronomy.json",
    jos: "Joshua.json",
    jg: "Judges.json",
    rt: "Ruth.json",
    "1s": "I_Samuel.json",
    "2s": "II_Samuel.json",
    "1r": "I_Kings.json",
    "2r": "II_Kings.json",
    "1ch": "I_Chronicles.json",
    "2ch": "II_Chronicles.json",
    ezr: "Ezra.json",
    ne: "Nehemiah.json",
    tb: "Tobit.json",
    jdt: "Judith.json",
    es: "Esther.json",
    job: "Job.json",
    ps: "Psalms.json",
    pr: "Proverbs.json",
    ec: "Ecclesiastes.json",
    ct: "Song_of_Solomon.json",
    sag: "Wisdom.json",
    sir: "Sirach.json",
    is: "Isaiah.json",
    jr: "Jeremiah.json",
    lm: "Lamentations.json",
    ba: "Baruch.json",
    ez: "Ezekiel.json",
    dn: "Daniel.json",
    os: "Hosea.json",
    jl: "Joel.json",
    am: "Amos.json",
    ab: "Obadiah.json",
    jon: "Jonah.json",
    mi: "Micah.json",
    na: "Nahum.json",
    ha: "Habakkuk.json",
    so: "Zephaniah.json",
    ag: "Haggai.json",
    za: "Zechariah.json",
    ml: "Malachi.json",
    mt: "Matthew.json",
    mc: "Mark.json",
    lc: "Luke.json",
    jn: "John.json",
    ac: "Acts.json",
    rm: "Romans.json",
    "1co": "I_Corinthians.json",
    "2co": "II_Corinthians.json",
    ga: "Galatians.json",
    ep: "Ephesians.json",
    ph: "Philippians.json",
    col: "Colossians.json",
    "1th": "I_Thessalonians.json",
    "2th": "II_Thessalonians.json",
    "1tm": "I_Timothy.json",
    "2tm": "II_Timothy.json",
    tt: "Titus.json",
    phm: "Philemon.json",
    he: "Hebrews.json",
    jc: "James.json",
    "1p": "I_Peter.json",
    "2p": "II_Peter.json",
    "1jn": "I_John.json",
    "2jn": "II_John.json",
    "3jn": "III_John.json",
    jude: "Jude.json",
    ap: "Revelation_of_John.json",
    "1m": "I_Maccabees.json",
    "2m": "II_Maccabees.json",
  }
  const bibleBooks = useMemo(() => {
    return allBibleBooks.filter((book) => {
      const file = fileMap[book.id]
      return file && availableFiles.includes(file)
    })
  }, [availableFiles])

  const fetchChapterContent = async (bookId: string, chapter: number) => {
    setLoading(true)
    try {
      let data: any = null

      // Génère le nom de fichier à partir du mapping complet
      const book = bibleBooks.find((b) => b.id === bookId)
      if (!book) {
        console.error(`Livre non trouvé: ${bookId}`)
        setChapterVerses([])
        return
      }

      const fileName = fileMap[book.id]
      if (!fileName) {
        console.error(`Fichier non trouvé pour le livre: ${book.name} (${book.id})`)
        setChapterVerses([])
        return
      }

      console.log(`📚 Chargement du livre ${book.name} (${fileName}), chapitre ${chapter}`)
      const response = await fetch(`/bible/${fileName}`)
      if (!response.ok) {
        throw new Error(`Erreur HTTP ${response.status}: ${response.statusText}`)
      }

      data = await response.json()
      console.log(`✅ Données chargées pour ${book.name}, recherche du chapitre ${chapter}`)

      if (!data || !data.chapters) {
        console.error(`Structure de données invalide pour ${book.name}:`, data)
        setChapterVerses([])
        return
      }

      // Recherche du chapitre demandé
      const chapterData = data.chapters.find((c: any) => c.chapter === chapter)
      if (!chapterData) {
        console.error(`Chapitre ${chapter} non trouvé dans ${book.name}`)
        setChapterVerses([])
        return
      }

      if (!chapterData.verses || chapterData.verses.length === 0) {
        console.error(`Aucun verset trouvé pour ${book.name} ${chapter}`)
        setChapterVerses([])
        return
      }

      console.log(`✅ ${chapterData.verses.length} versets trouvés pour ${book.name} ${chapter}`)
      setChapterVerses(chapterData.verses)
    } catch (error) {
      console.error(`Erreur lors du chargement de ${bookId} ${chapter}:`, error)
      setChapterVerses([])
    } finally {
      setLoading(false)
    }
  }

  const toggleBookmark = (reference: string) => {
    const newBookmarks = bookmarks.includes(reference)
      ? bookmarks.filter((b) => b !== reference)
      : [...bookmarks, reference]

    setBookmarks(newBookmarks)
    localStorage.setItem("bible-bookmarks", JSON.stringify(newBookmarks))
  }

  useEffect(() => {
    const savedBookmarks = localStorage.getItem("bible-bookmarks")
    if (savedBookmarks) {
      setBookmarks(JSON.parse(savedBookmarks))
    }
  }, [])

  useEffect(() => {
    if (selectedBook && view === "book") {
      fetchChapterContent(selectedBook.id, selectedChapter)
    }
  }, [selectedBook, selectedChapter, view])

  const handleBookSelect = (book: BibleBook) => {
    setSelectedBook(book)
    setSelectedChapter(1)
    setView("book")
  }

  const handleBack = () => {
    setView("list")
    setSelectedBook(null)
    setChapterVerses([])
  }

  const filteredBooks = useMemo(() => {
    if (!searchQuery) return bibleBooks
    return bibleBooks.filter((book) => book.name.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [bibleBooks, searchQuery])

  return (
    <div className="h-full overflow-y-auto custom-scrollbar p-3 sm:p-4 md:p-6 max-w-7xl mx-auto">
      <div className="mb-4 sm:mb-6 animate-slide-in-right">
        <h1 className="text-2xl sm:text-3xl font-bold text-liturgical-primary mb-2">Sainte Bible</h1>
        <p className="text-sm sm:text-base text-muted-foreground">Parole de Dieu pour nourrir votre foi</p>
      </div>

      {view === "list" ? (
        // First interface: List of books
        <div className="space-y-4">
          <Card className="liturgical-card hover-lift">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="flex items-center text-liturgical-primary text-base sm:text-lg">
                <Search className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                Rechercher un livre
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <Input
                placeholder="Rechercher un livre..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="text-sm sm:text-base"
              />
            </CardContent>
          </Card>

          <Card className="liturgical-card hover-lift">
            <CardHeader>
              <CardTitle className="text-liturgical-primary flex items-center">
                <BookOpen className="h-5 w-5 mr-2" />
                Programme Annuel de Lecture
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Programme de lecture de la Bible du 30 novembre 2025 au 22 novembre 2026 (358 jours)
              </p>
              <div className="max-h-96 overflow-y-auto custom-scrollbar space-y-2 text-xs">
                <details className="bg-liturgical-bg/30 p-2 rounded">
                  <summary className="font-semibold cursor-pointer">Novembre 2025</summary>
                  <div className="mt-2 space-y-1 pl-2">
                    <p>J1 - 30 Nov: Genèse 1-4</p>
                  </div>
                </details>
                <details className="bg-liturgical-bg/30 p-2 rounded">
                  <summary className="font-semibold cursor-pointer">Décembre 2025</summary>
                  <div className="mt-2 space-y-1 pl-2">
                    <p>J2 - 01 Déc: Genèse 5-8</p>
                    <p>J3 - 02 Déc: Genèse 9-12</p>
                    <p>J4 - 03 Déc: Genèse 13-16</p>
                    <p>J5 - 04 Déc: Genèse 17-20</p>
                    <p>J6 - 05 Déc: Genèse 21-24</p>
                    <p>J7 - 06 Déc: Genèse 25-28</p>
                    <p>J8 - 07 Déc: Genèse 29-32</p>
                    <p>J9 - 08 Déc: Genèse 33-36</p>
                    <p>J10 - 09 Déc: Genèse 37-40</p>
                    <p>J11 - 10 Déc: Genèse 41-44</p>
                    <p>J12 - 11 Déc: Genèse 45-48</p>
                    <p>J13 - 12 Déc: Genèse 49-50 (fin + commentaire)</p>
                    <p>J14 - 13 Déc: Exode 1-4</p>
                    <p>J15 - 14 Déc: Exode 5-8</p>
                    <p>J16 - 15 Déc: Exode 9-12</p>
                    <p>J17 - 16 Déc: Exode 13-16</p>
                    <p>J18 - 17 Déc: Exode 17-20</p>
                    <p>J19 - 18 Déc: Exode 21-24</p>
                    <p>J20 - 19 Déc: Exode 25-28</p>
                    <p>J21 - 20 Déc: Exode 29-32</p>
                    <p>J22 - 21 Déc: Exode 33-36</p>
                    <p>J23 - 22 Déc: Exode 37-40 (fin + commentaire)</p>
                    <p>J24 - 23 Déc: Lévitique 1-4</p>
                    <p>J25 - 24 Déc: Lévitique 5-8</p>
                    <p>J26 - 25 Déc: Lévitique 9-12</p>
                    <p>J27 - 26 Déc: Lévitique 13-15</p>
                    <p>J28 - 27 Déc: Lévitique 16-18</p>
                    <p>J29 - 28 Déc: Lévitique 19-21</p>
                    <p>J30 - 29 Déc: Lévitique 22-24</p>
                    <p>J31 - 30 Déc: Lévitique 25-27 (fin + commentaire)</p>
                    <p>J32 - 31 Déc: Nombres 1-4</p>
                  </div>
                </details>
                {/* Continue with all other months... */}
                <p className="text-xs text-muted-foreground italic mt-4 p-2 bg-liturgical-bg/20 rounded">
                  📖 Lisez 3-5 chapitres/jour selon la longueur. Jours de rattrapage: 15 fév, 30 avr, 15 jul, 30 sep
                  2026.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Ancien Testament */}
            <Card className="liturgical-card hover-lift">
              <CardHeader>
                <CardTitle className="text-liturgical-primary">Ancien Testament</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-1 max-h-96 overflow-y-auto custom-scrollbar">
                  {filteredBooks
                    .filter((book) => book.testament === "AT")
                    .map((book) => (
                      <Button
                        key={book.id}
                        variant="ghost"
                        size="sm"
                        onClick={() => handleBookSelect(book)}
                        className="w-full justify-start text-xs hover-lift"
                      >
                        <Book className="h-3 w-3 mr-2" />
                        {book.name}
                      </Button>
                    ))}
                </div>
              </CardContent>
            </Card>

            {/* Nouveau Testament */}
            <Card className="liturgical-card hover-lift">
              <CardHeader>
                <CardTitle className="text-liturgical-primary">Nouveau Testament</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-1 max-h-96 overflow-y-auto custom-scrollbar">
                  {filteredBooks
                    .filter((book) => book.testament === "NT")
                    .map((book) => (
                      <Button
                        key={book.id}
                        variant="ghost"
                        size="sm"
                        onClick={() => handleBookSelect(book)}
                        className="w-full justify-start text-xs hover-lift"
                      >
                        <Book className="h-3 w-3 mr-2" />
                        {book.name}
                      </Button>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        // Second interface: Book content with back button
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleBack} className="hover-lift bg-transparent">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour
            </Button>
          </div>

          {selectedBook && (
            <Card className="liturgical-card hover-lift">
              <CardHeader className="pb-3 sm:pb-4">
                <CardTitle className="flex flex-col sm:flex-row sm:items-center justify-between text-liturgical-primary text-base sm:text-lg gap-2">
                  <span className="truncate">
                    {selectedBook.name} - Chapitre {selectedChapter}
                  </span>
                  <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedChapter(Math.max(1, selectedChapter - 1))}
                      disabled={selectedChapter <= 1}
                      className="h-8 w-8 p-0"
                    >
                      <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
                    </Button>
                    <Select
                      value={selectedChapter.toString()}
                      onValueChange={(value) => setSelectedChapter(Number.parseInt(value))}
                    >
                      <SelectTrigger className="w-16 sm:w-20 h-8 text-xs sm:text-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: selectedBook.chapters }, (_, i) => i + 1).map((ch) => (
                          <SelectItem key={ch} value={ch.toString()}>
                            {ch}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedChapter(Math.min(selectedBook.chapters, selectedChapter + 1))}
                      disabled={selectedChapter >= selectedBook.chapters}
                      className="h-8 w-8 p-0"
                    >
                      <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                {loading ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">Chargement...</p>
                  </div>
                ) : chapterVerses.length > 0 ? (
                  <div className="space-y-0 max-h-[600px] overflow-y-auto custom-scrollbar pr-2">
                    {chapterVerses.map((verse, index) => (
                      <div
                        key={index}
                        className="flex items-start group hover:bg-liturgical-bg/30 transition-colors duration-200"
                      >
                        <span className="text-xs font-bold text-liturgical-primary w-8 flex-shrink-0 text-left pt-1">
                          {verse.verse}
                        </span>
                        <div className="flex-1 py-1">
                          <p className="text-sm leading-relaxed text-justify">{verse.text}</p>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => toggleBookmark(`${selectedBook.name} ${selectedChapter}:${verse.verse}`)}
                            className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity duration-200 float-right -mt-6"
                          >
                            <Star
                              className={`h-3 w-3 ${bookmarks.includes(`${selectedBook.name} ${selectedChapter}:${verse.verse}`) ? "fill-current text-liturgical-primary" : ""}`}
                            />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">Aucun verset disponible pour ce chapitre.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}
