export interface ChurchFather {
  id: string
  name: string
  period: string
  title: string
  biography: string
  teachings: string[]
  famousQuotes: string[]
}

export interface Pope {
  id: string
  name: string
  period: string
  title: string
  biography: string
  majorContributions: string[]
  encyclicals?: string[]
}

export interface MagisteriumDoc {
  id: string
  title: string
  type: string
  date: string
  author: string
  summary: string
  keyPoints: string[]
}

export const churchFathers: ChurchFather[] = [
  {
    id: "augustin",
    name: "Saint Augustin d'Hippone",
    period: "354-430",
    title: "Docteur de la Grâce",
    biography:
      "Né à Thagaste (Algérie actuelle), Augustin mena une vie dissolue avant sa conversion spectaculaire à 32 ans. Évêque d'Hippone, il est l'un des plus grands théologiens de l'Église. Ses œuvres, notamment les Confessions et La Cité de Dieu, ont profondément marqué la pensée chrétienne occidentale.",
    teachings: [
      "La grâce divine est nécessaire au salut",
      "L'amour de Dieu et du prochain comme fondement de la vie chrétienne",
      "La distinction entre la Cité de Dieu et la cité terrestre",
      "La théologie du péché originel et de la rédemption",
      "L'importance de la vie intérieure et de la prière contemplative",
    ],
    famousQuotes: [
      "Tu nous as faits pour toi, Seigneur, et notre cœur est sans repos tant qu'il ne demeure en toi.",
      "Aime et fais ce que tu veux.",
      "La mesure de l'amour, c'est d'aimer sans mesure.",
      "Tard je t'ai aimée, ô beauté si ancienne et si nouvelle.",
    ],
  },
  {
    id: "jerome",
    name: "Saint Jérôme",
    period: "347-420",
    title: "Docteur de l'Écriture",
    biography:
      "Né en Dalmatie, Jérôme fut un grand érudit et traducteur de la Bible. Il réalisa la Vulgate, traduction latine de la Bible qui devint la version officielle de l'Église pendant plus de mille ans. Ermite à Bethléem, il consacra sa vie à l'étude et à la diffusion des Écritures.",
    teachings: [
      "L'importance primordiale de l'Écriture Sainte",
      "La nécessité d'étudier les langues bibliques (hébreu, grec)",
      "La vie monastique et ascétique",
      "La virginité consacrée",
      "L'interprétation littérale et spirituelle de la Bible",
    ],
    famousQuotes: [
      "Ignorer les Écritures, c'est ignorer le Christ.",
      "La lecture assidue et la méditation savante font du prêtre un théologien.",
      "Aime la science des Écritures et tu n'aimeras pas les vices de la chair.",
    ],
  },
  {
    id: "ambroise",
    name: "Saint Ambroise de Milan",
    period: "340-397",
    title: "Docteur de l'Église",
    biography:
      "Gouverneur de Milan, Ambroise fut élu évêque par acclamation populaire alors qu'il n'était encore que catéchumène. Il devint un grand pasteur, défenseur de l'orthodoxie face à l'arianisme, et joua un rôle crucial dans la conversion de saint Augustin. Il développa la liturgie et la musique sacrée.",
    teachings: [
      "L'indépendance de l'Église face au pouvoir temporel",
      "La dignité de la vie consacrée",
      "L'importance de la liturgie et du chant sacré",
      "La doctrine eucharistique",
      "La pénitence et la miséricorde divine",
    ],
    famousQuotes: [
      "Là où est Pierre, là est l'Église.",
      "Nous devons prier comme si tout dépendait de Dieu, et travailler comme si tout dépendait de nous.",
      "Personne ne guérit par lui-même les blessures de son âme.",
    ],
  },
  {
    id: "athanase",
    name: "Saint Athanase d'Alexandrie",
    period: "296-373",
    title: "Père de l'Orthodoxie",
    biography:
      "Patriarche d'Alexandrie, Athanase fut le grand défenseur de la divinité du Christ contre l'hérésie arienne. Exilé cinq fois pour sa foi, il resta inébranlable dans la défense du Credo de Nicée. Son œuvre théologique, notamment 'Sur l'Incarnation', est fondamentale pour la christologie.",
    teachings: [
      "La pleine divinité du Christ (consubstantiel au Père)",
      "L'Incarnation comme déification de l'humanité",
      "La Trinité : un seul Dieu en trois Personnes",
      "La grâce divinisante",
      "La résistance héroïque pour la vérité de la foi",
    ],
    famousQuotes: [
      "Dieu s'est fait homme pour que l'homme devienne Dieu.",
      "Même si le monde entier est contre Athanase, Athanase est contre le monde.",
      "Le Fils de Dieu s'est fait homme pour nous faire Dieu.",
    ],
  },
  {
    id: "jean-chrysostome",
    name: "Saint Jean Chrysostome",
    period: "349-407",
    title: "Docteur de l'Eucharistie",
    biography:
      "Surnommé 'Bouche d'Or' pour son éloquence, Jean fut patriarche de Constantinople. Prédicateur exceptionnel, il commenta l'Écriture avec profondeur et clarté. Réformateur courageux, il dénonça les abus du clergé et de la cour impériale, ce qui lui valut l'exil où il mourut.",
    teachings: [
      "L'importance de la prédication et de l'homélie",
      "La présence réelle du Christ dans l'Eucharistie",
      "La charité envers les pauvres comme critère de foi authentique",
      "La dignité du sacerdoce",
      "La vie familiale chrétienne",
    ],
    famousQuotes: [
      "Si tu ne peux pas jeûner, fais l'aumône.",
      "Veux-tu honorer le Corps du Christ ? Ne le méprise pas lorsqu'il est nu dans les pauvres.",
      "La prière est la lumière de l'âme.",
    ],
  },
  {
    id: "gregoire-grand",
    name: "Saint Grégoire le Grand",
    period: "540-604",
    title: "Docteur de l'Église",
    biography:
      "Moine bénédictin devenu pape, Grégoire réforma l'Église, développa la liturgie (chant grégorien), évangélisa l'Angleterre et écrivit des œuvres spirituelles majeures. Son 'Pastoral' sur le ministère épiscopal reste une référence. Il est l'un des quatre grands Docteurs de l'Église d'Occident.",
    teachings: [
      "La charge pastorale comme service et responsabilité",
      "La contemplation et l'action doivent s'unir",
      "L'humilité comme fondement de toute vertu",
      "La liturgie comme prière de l'Église",
      "Le purgatoire et la prière pour les défunts",
    ],
    famousQuotes: [
      "L'amour de Dieu n'est jamais oisif : là où il existe, il fait de grandes choses.",
      "Celui qui désire le bien suprême doit vivre dans le bien suprême.",
      "La contemplation anticipe en quelque sorte le ciel sur la terre.",
    ],
  },
]

export const popes: Pope[] = [
  {
    id: "leon-xiii",
    name: "Léon XIII",
    period: "1878-1903",
    title: "Pape de la Doctrine Sociale",
    biography:
      "Gioacchino Pecci, élu pape à 68 ans, régna 25 ans. Il ouvrit l'Église au monde moderne tout en défendant la doctrine traditionnelle. Son encyclique Rerum Novarum (1891) fonda la doctrine sociale de l'Église. Il promut les études thomistes et encouragea les études bibliques.",
    majorContributions: [
      "Fondation de la doctrine sociale de l'Église",
      "Renouveau des études thomistes",
      "Promotion de la dévotion au Rosaire",
      "Ouverture des archives vaticanes aux chercheurs",
      "Défense des droits des travailleurs",
    ],
    encyclicals: [
      "Rerum Novarum (1891) - Sur la condition des ouvriers",
      "Aeterni Patris (1879) - Sur la philosophie chrétienne",
      "Providentissimus Deus (1893) - Sur les études bibliques",
    ],
  },
  {
    id: "pie-x",
    name: "Saint Pie X",
    period: "1903-1914",
    title: "Pape de l'Eucharistie",
    biography:
      "Giuseppe Sarto, d'origine humble, fut un pasteur proche du peuple. Il promut la communion fréquente et la communion des enfants dès l'âge de raison. Il réforma la liturgie, le droit canon et la formation des prêtres. Canonisé en 1954, il est le patron des catéchistes.",
    majorContributions: [
      "Promotion de la communion fréquente et précoce",
      "Réforme de la liturgie et du chant sacré",
      "Réforme du droit canon",
      "Lutte contre le modernisme",
      "Catéchisme pour toute l'Église",
    ],
    encyclicals: [
      "Pascendi Dominici Gregis (1907) - Contre le modernisme",
      "Acerbo Nimis (1905) - Sur l'enseignement du catéchisme",
    ],
  },
  {
    id: "jean-xxiii",
    name: "Saint Jean XXIII",
    period: "1958-1963",
    title: "Le Bon Pape",
    biography:
      "Angelo Roncalli, élu à 77 ans, surprit le monde en convoquant le Concile Vatican II pour un 'aggiornamento' (mise à jour) de l'Église. Homme de paix et de dialogue, il ouvrit l'Église au monde moderne. Son encyclique Pacem in Terris prôna la paix mondiale. Canonisé en 2014.",
    majorContributions: [
      "Convocation du Concile Vatican II",
      "Promotion de la paix mondiale",
      "Dialogue œcuménique et interreligieux",
      "Réforme du calendrier liturgique",
      "Simplicité et proximité pastorale",
    ],
    encyclicals: [
      "Mater et Magistra (1961) - Sur la doctrine sociale",
      "Pacem in Terris (1963) - Sur la paix entre toutes les nations",
    ],
  },
  {
    id: "paul-vi",
    name: "Saint Paul VI",
    period: "1963-1978",
    title: "Pape du Concile",
    biography:
      "Giovanni Battista Montini poursuivit et conclut le Concile Vatican II. Il mit en œuvre ses réformes, notamment liturgiques. Son encyclique Humanae Vitae (1968) sur la régulation des naissances fut controversée mais prophétique. Il voyagea beaucoup, premier pape à visiter les cinq continents. Canonisé en 2018.",
    majorContributions: [
      "Conclusion et mise en œuvre de Vatican II",
      "Réforme liturgique (nouvelle messe)",
      "Défense de la vie et de la famille",
      "Évangélisation du monde moderne",
      "Dialogue avec les autres religions",
    ],
    encyclicals: [
      "Humanae Vitae (1968) - Sur la régulation des naissances",
      "Populorum Progressio (1967) - Sur le développement des peuples",
      "Evangelii Nuntiandi (1975) - Sur l'évangélisation",
    ],
  },
  {
    id: "jean-paul-ii",
    name: "Saint Jean-Paul II",
    period: "1978-2005",
    title: "Le Grand",
    biography:
      "Karol Wojtyła, premier pape non italien depuis 455 ans, régna 27 ans. Acteur majeur de la chute du communisme, il voyagea dans 129 pays, béatifia et canonisa plus de saints que tous ses prédécesseurs réunis. Théologien du corps et de la famille, il promut la nouvelle évangélisation. Canonisé en 2014.",
    majorContributions: [
      "Chute du communisme en Europe de l'Est",
      "Nouvelle évangélisation et Journées Mondiales de la Jeunesse",
      "Théologie du corps et de la famille",
      "Dialogue interreligieux (Assise 1986)",
      "Promotion de la culture de la vie",
    ],
    encyclicals: [
      "Redemptor Hominis (1979) - Sur la rédemption de l'homme",
      "Veritatis Splendor (1993) - Sur la morale",
      "Evangelium Vitae (1995) - Sur la vie",
      "Fides et Ratio (1998) - Sur la foi et la raison",
    ],
  },
  {
    id: "benoit-xvi",
    name: "Benoît XVI",
    period: "2005-2013",
    title: "Le Théologien",
    biography:
      "Joseph Ratzinger, théologien brillant, fut préfet de la Congrégation pour la Doctrine de la Foi sous Jean-Paul II. Pape à 78 ans, il enseigna avec profondeur sur la foi, la liturgie et la charité. En 2013, il renonça au pontificat, premier pape à le faire depuis 600 ans. Il vécut en prière jusqu'à sa mort en 2022.",
    majorContributions: [
      "Approfondissement théologique de la foi",
      "Promotion de la liturgie traditionnelle",
      "Dialogue foi-raison",
      "Lutte contre les abus dans l'Église",
      "Renonciation historique au pontificat",
    ],
    encyclicals: [
      "Deus Caritas Est (2005) - Sur l'amour chrétien",
      "Spe Salvi (2007) - Sur l'espérance chrétienne",
      "Caritas in Veritate (2009) - Sur le développement humain intégral",
    ],
  },
  {
    id: "francois",
    name: "Pape François",
    period: "2013-présent",
    title: "Évêque de Rome",
    biography:
      "Jorge Mario Bergoglio, jésuite argentin, premier pape américain et premier jésuite pape. Il prit le nom de François en hommage à saint François d'Assise. Il prône une Église pauvre pour les pauvres, la miséricorde, l'écologie intégrale et la synodalité. Son style simple et direct touche le monde entier.",
    majorContributions: [
      "Église pauvre pour les pauvres",
      "Miséricorde et accompagnement pastoral",
      "Écologie intégrale",
      "Synodalité et réforme de la Curie",
      "Dialogue avec les périphéries",
    ],
    encyclicals: [
      "Lumen Fidei (2013) - Sur la foi",
      "Laudato Si' (2015) - Sur la sauvegarde de la maison commune",
      "Fratelli Tutti (2020) - Sur la fraternité et l'amitié sociale",
    ],
  },
]

export const magisteriumDocs: MagisteriumDoc[] = [
  {
    id: "catechisme",
    title: "Catéchisme de l'Église Catholique",
    type: "Catéchisme",
    date: "1992",
    author: "Jean-Paul II",
    summary:
      "Exposé complet et systématique de la foi catholique, divisé en quatre parties : la profession de foi (Credo), les sacrements, la vie dans le Christ (morale), et la prière chrétienne.",
    keyPoints: [
      "Synthèse de toute la doctrine catholique",
      "Référence pour la catéchèse",
      "Quatre piliers : foi, sacrements, morale, prière",
      "Fondé sur l'Écriture, la Tradition et le Magistère",
      "Pour tous les fidèles et catéchistes",
    ],
  },
  {
    id: "dei-verbum",
    title: "Dei Verbum",
    type: "Constitution Dogmatique",
    date: "1965",
    author: "Concile Vatican II",
    summary:
      "Constitution sur la Révélation divine. Elle enseigne que Dieu se révèle par sa Parole, transmise par l'Écriture et la Tradition, interprétée par le Magistère. Elle encourage la lecture de la Bible.",
    keyPoints: [
      "Dieu se révèle par amour",
      "Écriture et Tradition forment un seul dépôt de la foi",
      "Le Magistère est au service de la Parole",
      "Encouragement à la lecture de la Bible",
      "L'Écriture est âme de la théologie",
    ],
  },
  {
    id: "lumen-gentium",
    title: "Lumen Gentium",
    type: "Constitution Dogmatique",
    date: "1964",
    author: "Concile Vatican II",
    summary:
      "Constitution sur l'Église. Elle présente l'Église comme mystère, peuple de Dieu, corps du Christ. Elle enseigne sur la hiérarchie, les laïcs, la vocation universelle à la sainteté, et Marie.",
    keyPoints: [
      "L'Église est mystère et sacrement",
      "Peuple de Dieu en marche",
      "Vocation universelle à la sainteté",
      "Rôle des laïcs dans l'Église et le monde",
      "Marie, Mère de l'Église",
    ],
  },
  {
    id: "gaudium-et-spes",
    title: "Gaudium et Spes",
    type: "Constitution Pastorale",
    date: "1965",
    author: "Concile Vatican II",
    summary:
      "Constitution sur l'Église dans le monde de ce temps. Elle traite de la dignité humaine, de la communauté humaine, de l'activité humaine, du mariage et de la famille, de la culture, de l'économie, de la politique et de la paix.",
    keyPoints: [
      "Solidarité de l'Église avec le monde",
      "Dignité de la personne humaine",
      "Bien commun et justice sociale",
      "Mariage et famille",
      "Promotion de la paix",
    ],
  },
  {
    id: "sacrosanctum-concilium",
    title: "Sacrosanctum Concilium",
    type: "Constitution",
    date: "1963",
    author: "Concile Vatican II",
    summary:
      "Constitution sur la sainte liturgie. Elle enseigne que la liturgie est le sommet et la source de la vie de l'Église. Elle a lancé la réforme liturgique, promouvant la participation active des fidèles.",
    keyPoints: [
      "La liturgie, sommet et source de la vie de l'Église",
      "Participation active des fidèles",
      "Réforme liturgique",
      "Eucharistie, centre de la liturgie",
      "Année liturgique",
    ],
  },
]
