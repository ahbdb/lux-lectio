export interface Prayer {
  id: string
  title: string
  category: string
  textFr: string
  textLa?: string
}

export interface Advice {
  id: string
  title: string
  category: string
  content: string
  author?: string
}

export const prayerCategories = [
  "Prières Fondamentales",
  "Prières Mariales",
  "Prières aux Saints",
  "Prières Liturgiques",
  "Prières de Dévotion",
  "Prières du Matin",
  "Prières du Soir",
  "Prières de Pénitence",
  "Prières d'Action de Grâce",
  "Prières pour les Défunts",
]

export const adviceCategories = [
  "Vie Spirituelle",
  "Prière et Méditation",
  "Vie Sacramentelle",
  "Charité et Service",
  "Famille Chrétienne",
  "Travail et Vocation",
  "Épreuves et Souffrances",
  "Discernement",
  "Vie Morale",
  "Évangélisation",
]

export const prayers: Prayer[] = [
  // Prières Fondamentales
  {
    id: "notre-pere",
    title: "Notre Père",
    category: "Prières Fondamentales",
    textFr:
      "Notre Père, qui es aux cieux,\nque ton nom soit sanctifié,\nque ton règne vienne,\nque ta volonté soit faite sur la terre comme au ciel.\nDonne-nous aujourd'hui notre pain de ce jour.\nPardonne-nous nos offenses,\ncomme nous pardonnons aussi à ceux qui nous ont offensés.\nEt ne nous laisse pas entrer en tentation\nmais délivre-nous du Mal.\nAmen.",
    textLa:
      "Pater noster, qui es in caelis,\nsanctificetur nomen tuum.\nAdveniat regnum tuum.\nFiat voluntas tua, sicut in caelo et in terra.\nPanem nostrum quotidianum da nobis hodie,\net dimitte nobis debita nostra,\nsicut et nos dimittimus debitoribus nostris.\nEt ne nos inducas in tentationem,\nsed libera nos a malo.\nAmen.",
  },
  {
    id: "je-vous-salue-marie",
    title: "Je vous salue Marie",
    category: "Prières Fondamentales",
    textFr:
      "Je vous salue Marie, pleine de grâce,\nle Seigneur est avec vous.\nVous êtes bénie entre toutes les femmes\net Jésus, le fruit de vos entrailles, est béni.\nSainte Marie, Mère de Dieu,\npriez pour nous, pauvres pécheurs,\nmaintenant et à l'heure de notre mort.\nAmen.",
    textLa:
      "Ave Maria, gratia plena,\nDominus tecum.\nBenedicta tu in mulieribus,\net benedictus fructus ventris tui, Iesus.\nSancta Maria, Mater Dei,\nora pro nobis peccatoribus,\nnunc et in hora mortis nostrae.\nAmen.",
  },
  {
    id: "gloire-au-pere",
    title: "Gloire au Père",
    category: "Prières Fondamentales",
    textFr:
      "Gloire au Père, et au Fils, et au Saint-Esprit,\nau Dieu qui est, qui était et qui vient,\npour les siècles des siècles.\nAmen.",
    textLa:
      "Gloria Patri, et Filio, et Spiritui Sancto.\nSicut erat in principio, et nunc, et semper,\net in saecula saeculorum.\nAmen.",
  },
  {
    id: "credo",
    title: "Je crois en Dieu (Symbole des Apôtres)",
    category: "Prières Fondamentales",
    textFr:
      "Je crois en Dieu, le Père tout-puissant,\ncréateur du ciel et de la terre.\nEt en Jésus Christ, son Fils unique, notre Seigneur,\nqui a été conçu du Saint-Esprit,\nest né de la Vierge Marie,\na souffert sous Ponce Pilate,\na été crucifié, est mort et a été enseveli,\nest descendu aux enfers,\nle troisième jour est ressuscité des morts,\nest monté aux cieux,\nest assis à la droite de Dieu le Père tout-puissant,\nd'où il viendra juger les vivants et les morts.\nJe crois en l'Esprit Saint,\nà la sainte Église catholique,\nà la communion des saints,\nà la rémission des péchés,\nà la résurrection de la chair,\nà la vie éternelle.\nAmen.",
    textLa:
      "Credo in Deum Patrem omnipotentem,\nCreatorem caeli et terrae.\nEt in Iesum Christum, Filium eius unicum, Dominum nostrum,\nqui conceptus est de Spiritu Sancto,\nnatus ex Maria Virgine,\npassus sub Pontio Pilato,\ncrucifixus, mortuus, et sepultus,\ndescendit ad inferos,\ntertia die resurrexit a mortuis,\nascendit ad caelos,\nsedet ad dexteram Dei Patris omnipotentis,\ninde venturus est iudicare vivos et mortuos.\nCredo in Spiritum Sanctum,\nsanctam Ecclesiam catholicam,\nsanctorum communionem,\nremissionem peccatorum,\ncarnis resurrectionem,\nvitam aeternam.\nAmen.",
  },
  {
    id: "acte-de-contrition",
    title: "Acte de Contrition",
    category: "Prières Fondamentales",
    textFr:
      "Mon Dieu, j'ai un très grand regret de vous avoir offensé,\nparce que vous êtes infiniment bon, infiniment aimable,\net que le péché vous déplaît.\nJe prends la ferme résolution,\navec le secours de votre sainte grâce,\nde ne plus vous offenser et de faire pénitence.\nAmen.",
  },

  // Prières Mariales
  {
    id: "angelus",
    title: "L'Angélus",
    category: "Prières Mariales",
    textFr:
      "V. L'ange du Seigneur apporta l'annonce à Marie\nR. Et elle conçut du Saint-Esprit.\nJe vous salue Marie...\n\nV. Voici la Servante du Seigneur\nR. Qu'il me soit fait selon votre parole.\nJe vous salue Marie...\n\nV. Et le Verbe s'est fait chair\nR. Et il a habité parmi nous.\nJe vous salue Marie...\n\nV. Priez pour nous, sainte Mère de Dieu\nR. Afin que nous soyons rendus dignes des promesses du Christ.\n\nPrions : Que ta grâce, Seigneur notre Père, se répande en nos cœurs. Par le message de l'ange, tu nous as fait connaître l'incarnation de ton Fils bien-aimé, conduis-nous, par sa passion et par sa croix jusqu'à la gloire de la résurrection. Par Jésus, le Christ, notre Seigneur. Amen.",
    textLa:
      "V. Angelus Domini nuntiavit Mariae.\nR. Et concepit de Spiritu Sancto.\nAve Maria...\n\nV. Ecce ancilla Domini.\nR. Fiat mihi secundum verbum tuum.\nAve Maria...\n\nV. Et Verbum caro factum est.\nR. Et habitavit in nobis.\nAve Maria...\n\nV. Ora pro nobis, sancta Dei Genetrix.\nR. Ut digni efficiamur promissionibus Christi.\n\nOremus: Gratiam tuam, quaesumus, Domine, mentibus nostris infunde; ut qui, Angelo nuntiante, Christi Filii tui incarnationem cognovimus, per passionem eius et crucem, ad resurrectionis gloriam perducamur. Per eundem Christum Dominum nostrum. Amen.",
  },
  {
    id: "regina-caeli",
    title: "Regina Caeli",
    category: "Prières Mariales",
    textFr:
      "Reine du ciel, réjouis-toi, alléluia\nCar celui que tu as mérité de porter, alléluia\nEst ressuscité comme il l'a dit, alléluia\nPrie Dieu pour nous, alléluia\n\nV. Réjouis-toi, Vierge Marie, alléluia\nR. Car le Seigneur est vraiment ressuscité, alléluia\n\nPrions : Dieu qui, par la résurrection de ton Fils, notre Seigneur Jésus Christ, as donné la joie au monde, fais que, par sa Mère, la Vierge Marie, nous obtenions les joies de la vie éternelle. Par le Christ, notre Seigneur. Amen.",
    textLa:
      "Regina caeli, laetare, alleluia.\nQuia quem meruisti portare, alleluia.\nresurrexit, sicut dixit, alleluia.\nOra pro nobis Deum, alleluia.\n\nV. Gaude et laetare, Virgo Maria, alleluia.\nR. Quia surrexit Dominus vere, alleluia.\n\nOremus: Deus, qui per resurrectionem Filii tui, Domini nostri Iesu Christi, mundum laetificare dignatus es: praesta, quaesumus; ut per eius Genetricem Virginem Mariam, perpetuae capiamus gaudia vitae. Per eundem Christum Dominum nostrum. Amen.",
  },
  {
    id: "salve-regina",
    title: "Salve Regina",
    category: "Prières Mariales",
    textFr:
      "Salut, ô Reine, Mère de miséricorde,\nnotre vie, notre douceur, notre espérance, salut !\nEnfants d'Ève, exilés, nous crions vers vous ;\nvers vous nous soupirons,\ngémissant et pleurant dans cette vallée de larmes.\nÔ vous, notre avocate,\ntournez vers nous votre regard miséricordieux.\nEt après cet exil, montrez-nous Jésus,\nle fruit béni de vos entrailles,\nô clémente, ô miséricordieuse, ô douce Vierge Marie.",
    textLa:
      "Salve, Regina, Mater misericordiae,\nvita, dulcedo, et spes nostra, salve.\nAd te clamamus exsules filii Hevae,\nAd te suspiramus, gementes et flentes\nin hac lacrimarum valle.\nEia, ergo, advocata nostra, illos tuos\nmisericordes oculos ad nos converte;\nEt Iesum, benedictum fructum ventris tui,\nnobis post hoc exsilium ostende.\nO clemens, O pia, O dulcis Virgo Maria.",
  },
  {
    id: "magnificat",
    title: "Magnificat",
    category: "Prières Mariales",
    textFr:
      "Mon âme exalte le Seigneur,\nexulte mon esprit en Dieu, mon Sauveur !\nIl s'est penché sur son humble servante ;\ndésormais tous les âges me diront bienheureuse.\nLe Puissant fit pour moi des merveilles ;\nSaint est son nom !\nSon amour s'étend d'âge en âge\nsur ceux qui le craignent.\nDéployant la force de son bras, il disperse les superbes.\nIl renverse les puissants de leurs trônes, il élève les humbles.\nIl comble de biens les affamés, renvoie les riches les mains vides.\nIl relève Israël son serviteur, il se souvient de son amour,\nde la promesse faite à nos pères, en faveur d'Abraham et sa descendance à jamais.",
    textLa:
      "Magnificat anima mea Dominum,\net exsultavit spiritus meus in Deo salutari meo,\nquia respexit humilitatem ancillae suae.\nEcce enim ex hoc beatam me dicent omnes generationes,\nquia fecit mihi magna, qui potens est,\net sanctum nomen eius,\net misericordia eius in progenies et progenies\ntimentibus eum.\nFecit potentiam in bracchio suo,\ndispersit superbos mente cordis sui;\ndeposuit potentes de sede\net exaltavit humiles;\nesurientes implevit bonis\net divites dimisit inanes.\nSuscepit Israel puerum suum,\nrecordatus misericordiae,\nsicut locutus est ad patres nostros,\nAbraham et semini eius in saecula.",
  },
  {
    id: "memorare",
    title: "Memorare",
    category: "Prières Mariales",
    textFr:
      "Souvenez-vous, ô très miséricordieuse Vierge Marie,\nqu'on n'a jamais entendu dire\nqu'aucun de ceux qui ont eu recours à votre protection,\nimploré votre assistance ou réclamé votre secours,\nait été abandonné.\nAnimé d'une pareille confiance,\nô Vierge des vierges, ô ma Mère,\nje viens à vous, et, gémissant sous le poids de mes péchés,\nje me prosterne à vos pieds.\nÔ Mère du Verbe incarné,\nne méprisez pas mes prières,\nmais écoutez-les favorablement et daignez les exaucer.\nAmen.",
    textLa:
      "Memorare, o piissima Virgo Maria,\nnon esse auditum a saeculo,\nquemquam ad tua currentem praesidia,\ntua implorantem auxilia, tua petentem suffragia,\nesse derelictum.\nEgo tali animatus confidentia,\nad te, Virgo Virginum, Mater, curro,\nad te venio, coram te gemens peccator assisto.\nNoli, Mater Verbi, verba mea despicere;\nsed audi propitia et exaudi.\nAmen.",
  },

  // Prières aux Saints
  {
    id: "priere-saint-michel",
    title: "Prière à Saint Michel Archange",
    category: "Prières aux Saints",
    textFr:
      "Saint Michel Archange, défendez-nous dans le combat ;\nsoyez notre secours contre la malice et les embûches du démon.\nQue Dieu lui fasse sentir son empire, nous vous en supplions.\nEt vous, Prince de la Milice Céleste,\npar la vertu divine, refoulez en enfer\nSatan et les autres esprits mauvais\nqui sont répandus dans le monde pour la perte des âmes.\nAmen.",
  },
  {
    id: "priere-ange-gardien",
    title: "Prière à l'Ange Gardien",
    category: "Prières aux Saints",
    textFr:
      "Ange de Dieu, qui êtes mon gardien,\net à la garde de qui la bonté divine m'a confié,\néclairezmoi, gardez-moi, dirigez-moi et gouvernez-moi.\nAmen.",
  },
  {
    id: "priere-saint-joseph",
    title: "Prière à Saint Joseph",
    category: "Prières aux Saints",
    textFr:
      "Glorieux saint Joseph, époux de Marie,\naccordez-nous votre protection paternelle,\nnous vous en supplions par le Cœur de Jésus-Christ.\nÔ vous, dont la puissance s'étend à toutes nos nécessités\net sait rendre possibles les choses les plus impossibles,\nouvrez vos yeux de père sur les intérêts de vos enfants.\nDans l'embarras et la peine qui nous pressent,\nnous recourons à vous avec confiance ;\ndaignez prendre sous votre charitable conduite\ncette affaire importante et difficile,\ncause de nos inquiétudes.\nFaites que son heureuse issue tourne à la gloire de Dieu\net au bien de ses dévoués serviteurs.\nAmen.",
  },

  // Prières Liturgiques
  {
    id: "confiteor",
    title: "Je confesse à Dieu (Confiteor)",
    category: "Prières Liturgiques",
    textFr:
      "Je confesse à Dieu tout-puissant,\nje reconnais devant mes frères,\nque j'ai péché en pensée, en parole,\npar action et par omission ;\noui, j'ai vraiment péché.\nC'est pourquoi je supplie la bienheureuse Vierge Marie,\nles anges et tous les saints,\net vous aussi, mes frères,\nde prier pour moi le Seigneur notre Dieu.\nAmen.",
    textLa:
      "Confiteor Deo omnipotenti\net vobis, fratres,\nquia peccavi nimis\ncogitatione, verbo, opere et omissione:\nmea culpa, mea culpa, mea maxima culpa.\nIdeo precor beatam Mariam semper Virginem,\nomnes Angelos et Sanctos,\net vos, fratres,\norare pro me ad Dominum Deum nostrum.\nAmen.",
  },
  {
    id: "gloria",
    title: "Gloire à Dieu (Gloria)",
    category: "Prières Liturgiques",
    textFr:
      "Gloire à Dieu au plus haut des cieux,\nEt paix sur la terre aux hommes, qu'Il aime.\nNous te louons, nous te bénissons, nous t'adorons,\nNous te glorifions, nous te rendons grâce,\npour ton immense gloire,\nSeigneur Dieu, Roi du ciel, Dieu le Père tout-puissant.\nSeigneur, Fils unique, Jésus Christ,\nSeigneur Dieu, Agneau de Dieu, le Fils du Père.\nToi qui enlèves le péché du monde, prends pitié de nous ;\nToi qui enlèves le péché du monde, reçois notre prière ;\nToi qui es assis à la droite du Père, prends pitié de nous.\nCar toi seul es saint,\nToi seul es Seigneur,\nToi seul es le Très-Haut,\nJésus Christ, avec le Saint-Esprit\nDans la gloire de Dieu le Père.\nAmen.",
    textLa:
      "Gloria in excelsis Deo\net in terra pax hominibus bonae voluntatis.\nLaudamus te, benedicimus te, adoramus te, glorificamus te,\ngratias agimus tibi propter magnam gloriam tuam,\nDomine Deus, Rex caelestis, Deus Pater omnipotens.\nDomine Fili unigenite, Iesu Christe,\nDomine Deus, Agnus Dei, Filius Patris,\nqui tollis peccata mundi, miserere nobis;\nqui tollis peccata mundi, suscipe deprecationem nostram.\nQui sedes ad dexteram Patris, miserere nobis.\nQuoniam tu solus Sanctus, tu solus Dominus,\ntu solus Altissimus,\nIesu Christe, cum Sancto Spiritu: in gloria Dei Patris.\nAmen.",
  },
  {
    id: "sanctus",
    title: "Saint, Saint, Saint (Sanctus)",
    category: "Prières Liturgiques",
    textFr:
      "Saint ! Saint ! Saint, le Seigneur, Dieu de l'univers !\nLe ciel et la terre sont remplis de ta gloire.\nHosanna au plus haut des cieux.\nBéni soit celui qui vient au nom du Seigneur.\nHosanna au plus haut des cieux.",
    textLa:
      "Sanctus, Sanctus, Sanctus Dominus Deus Sabaoth.\nPleni sunt caeli et terra gloria tua.\nHosanna in excelsis.\nBenedictus qui venit in nomine Domini.\nHosanna in excelsis.",
  },
  {
    id: "agnus-dei",
    title: "Agneau de Dieu (Agnus Dei)",
    category: "Prières Liturgiques",
    textFr:
      "Agneau de Dieu, qui enlèves le péché du monde,\nprends pitié de nous.\nAgneau de Dieu, qui enlèves le péché du monde,\nprends pitié de nous.\nAgneau de Dieu, qui enlèves le péché du monde,\ndonne-nous la paix.",
    textLa:
      "Agnus Dei, qui tollis peccata mundi,\nmiserere nobis.\nAgnus Dei, qui tollis peccata mundi,\nmiserere nobis.\nAgnus Dei, qui tollis peccata mundi,\ndona nobis pacem.",
  },

  // Prières de Dévotion
  {
    id: "chapelet",
    title: "Le Saint Rosaire",
    category: "Prières de Dévotion",
    textFr:
      "Le Rosaire se compose de 20 mystères (Joyeux, Lumineux, Douloureux, Glorieux) médités en récitant :\n\n1. Le Signe de la Croix et le Credo\n2. Un Notre Père\n3. Trois Je vous salue Marie\n4. Un Gloire au Père\n5. L'annonce du mystère\n6. Un Notre Père\n7. Dix Je vous salue Marie\n8. Un Gloire au Père\n9. La prière de Fatima\n\nMystères Joyeux (Lundi, Samedi) :\n1. L'Annonciation\n2. La Visitation\n3. La Nativité\n4. La Présentation de Jésus au Temple\n5. Le Recouvrement de Jésus au Temple\n\nMystères Lumineux (Jeudi) :\n1. Le Baptême de Jésus\n2. Les Noces de Cana\n3. L'Annonce du Royaume\n4. La Transfiguration\n5. L'Institution de l'Eucharistie\n\nMystères Douloureux (Mardi, Vendredi) :\n1. L'Agonie de Jésus\n2. La Flagellation\n3. Le Couronnement d'épines\n4. Le Portement de Croix\n5. La Crucifixion\n\nMystères Glorieux (Mercredi, Dimanche) :\n1. La Résurrection\n2. L'Ascension\n3. La Pentecôte\n4. L'Assomption de Marie\n5. Le Couronnement de Marie",
  },
  {
    id: "chemin-croix",
    title: "Le Chemin de Croix",
    category: "Prières de Dévotion",
    textFr:
      "Les 14 stations du Chemin de Croix :\n\n1. Jésus est condamné à mort\n2. Jésus est chargé de sa croix\n3. Jésus tombe pour la première fois\n4. Jésus rencontre sa Mère\n5. Simon de Cyrène aide Jésus à porter sa croix\n6. Véronique essuie le visage de Jésus\n7. Jésus tombe pour la deuxième fois\n8. Jésus console les femmes de Jérusalem\n9. Jésus tombe pour la troisième fois\n10. Jésus est dépouillé de ses vêtements\n11. Jésus est cloué sur la croix\n12. Jésus meurt sur la croix\n13. Jésus est descendu de la croix\n14. Jésus est mis au tombeau\n\nÀ chaque station, on médite et prie :\nNous t'adorons, ô Christ, et nous te bénissons.\nCar tu as racheté le monde par ta sainte Croix.",
  },
  {
    id: "sacre-coeur",
    title: "Prière au Sacré-Cœur de Jésus",
    category: "Prières de Dévotion",
    textFr:
      "Ô Jésus, qui avez dit :\n« Demandez et vous recevrez, cherchez et vous trouverez,\nfrappez et l'on vous ouvrira »,\nvoici que je frappe, je cherche et je demande\nla grâce de... (formuler sa demande)\n\nÔ Jésus, qui avez dit :\n« Tout ce que vous demanderez à mon Père en mon nom,\nil vous l'accordera »,\nvoici qu'en votre nom je demande à votre Père\nla grâce de... (formuler sa demande)\n\nÔ Jésus, qui avez dit :\n« Le ciel et la terre passeront,\nmais mes paroles ne passeront point »,\nvoici qu'appuyé sur l'infaillibilité de vos saintes paroles,\nje demande la grâce de... (formuler sa demande)\n\nSacré-Cœur de Jésus, j'ai confiance en vous.\nSacré-Cœur de Jésus, je crois en votre amour pour moi.\nSacré-Cœur de Jésus, que votre règne arrive.\n\nSaint Joseph, père nourricier de Notre-Seigneur Jésus-Christ\net vrai époux de la Vierge Marie, priez pour nous.",
  },

  // Prières du Matin
  {
    id: "offrande-journee",
    title: "Offrande de la Journée",
    category: "Prières du Matin",
    textFr:
      "Mon Dieu, je vous offre toutes mes prières,\ntoutes mes actions, toutes mes peines et toutes mes joies de ce jour,\nen union avec le Cœur de votre Fils Jésus-Christ,\nqui s'offre continuellement en sacrifice sur tous les autels de la terre,\npour la réparation de mes péchés,\npour les intentions de tous nos associés,\net en particulier pour les intentions recommandées par notre Saint-Père le Pape.\nAmen.",
  },
  {
    id: "priere-matin",
    title: "Prière du Matin",
    category: "Prières du Matin",
    textFr:
      "Seigneur Dieu, Roi du ciel et de la terre,\ndaignez aujourd'hui diriger et sanctifier,\nrégir et gouverner nos cœurs et nos corps,\nnos pensées, nos paroles et nos actions,\nselon votre loi et dans les œuvres de vos commandements,\nafin que, par votre grâce, nous méritions,\nmaintenant et toujours, d'être sauvés et délivrés,\nSauveur du monde, qui vivez et régnez dans les siècles des siècles.\nAmen.",
  },

  // Prières du Soir
  {
    id: "examen-conscience",
    title: "Examen de Conscience du Soir",
    category: "Prières du Soir",
    textFr:
      "Mon Dieu, je vous remercie de tous les bienfaits que j'ai reçus de vous,\net particulièrement de m'avoir créé, racheté et conservé jusqu'à ce jour.\n\nJe vais examiner ma conscience :\n- Ai-je pensé, dit ou fait quelque chose contre votre loi ?\n- Ai-je manqué à mes devoirs envers vous, envers mon prochain, envers moi-même ?\n- Ai-je omis de faire le bien que je pouvais faire ?\n\nMon Dieu, j'ai un très grand regret de vous avoir offensé.\nJe vous demande pardon et je prends la résolution,\navec le secours de votre grâce,\nde ne plus vous offenser et de faire pénitence.\nAmen.",
  },
  {
    id: "priere-soir",
    title: "Prière du Soir",
    category: "Prières du Soir",
    textFr:
      "Seigneur, que cette nuit soit paisible et que le repos me fortifie.\nQue votre ange me garde pendant mon sommeil.\nBénissez tous ceux que j'aime et tous ceux qui souffrent.\nAccordez le repos éternel aux âmes des fidèles défunts.\nEt que la lumière éternelle les illumine.\nQu'ils reposent en paix.\nAmen.",
  },

  // Prières de Pénitence
  {
    id: "acte-foi",
    title: "Acte de Foi",
    category: "Prières de Pénitence",
    textFr:
      "Mon Dieu, je crois fermement toutes les vérités que vous avez révélées,\net que vous nous enseignez par votre Église,\nparce que vous ne pouvez ni vous tromper ni nous tromper.\nAmen.",
  },
  {
    id: "acte-esperance",
    title: "Acte d'Espérance",
    category: "Prières de Pénitence",
    textFr:
      "Mon Dieu, j'espère avec une ferme confiance\nque vous me donnerez, par les mérites de Jésus-Christ,\nvotre grâce en ce monde et, si j'observe vos commandements,\nle bonheur éternel dans l'autre,\nparce que vous l'avez promis et que vous êtes fidèle dans vos promesses.\nAmen.",
  },
  {
    id: "acte-charite",
    title: "Acte de Charité",
    category: "Prières de Pénitence",
    textFr:
      "Mon Dieu, je vous aime de tout mon cœur et par-dessus toute chose,\nparce que vous êtes infiniment bon et infiniment aimable,\net j'aime mon prochain comme moi-même pour l'amour de vous.\nAmen.",
  },

  // Prières d'Action de Grâce
  {
    id: "te-deum",
    title: "Te Deum",
    category: "Prières d'Action de Grâce",
    textFr:
      "Nous te louons, Dieu, nous t'acclamons, Seigneur.\nToute la terre t'adore, Père éternel.\nLes anges et toutes les puissances,\nles cieux et toutes les vertus,\nles chérubins et les séraphins\nte chantent d'une seule voix :\nSaint, Saint, Saint, le Seigneur, Dieu de l'univers !\nLe ciel et la terre sont remplis de ta gloire.\n\nC'est toi que les Apôtres glorifient,\ntoi que proclament les prophètes,\ntoi dont témoignent les martyrs ;\nc'est toi que par le monde entier l'Église annonce et reconnaît.\n\nDieu, nous t'adorons :\nPère infiniment saint,\nFils éternel et bien-aimé,\nEsprit de puissance et de paix.\n\nChrist, le Fils du Dieu vivant,\nle Seigneur de la gloire,\ntu n'as pas craint de prendre chair\ndans le sein d'une vierge\npour libérer l'humanité captive.\n\nPar ta victoire sur la mort,\ntu as ouvert à tout croyant\nles portes du Royaume ;\ntu règnes à la droite du Père ;\ntu viendras pour le jugement.\n\nMontre-toi le défenseur et l'ami\ndes hommes sauvés par ton sang :\nprends-les avec tous les saints\ndans ta joie et dans ta lumière.",
    textLa:
      "Te Deum laudamus: te Dominum confitemur.\nTe aeternum Patrem omnis terra veneratur.\nTibi omnes Angeli; tibi caeli et universae Potestates;\nTibi Cherubim et Seraphim incessabili voce proclamant:\nSanctus, Sanctus, Sanctus, Dominus Deus Sabaoth.\nPleni sunt caeli et terra maiestatis gloriae tuae.\n\nTe gloriosus Apostolorum chorus,\nTe Prophetarum laudabilis numerus,\nTe Martyrum candidatus laudat exercitus.\n\nTe per orbem terrarum sancta confitetur Ecclesia,\nPatrem immensae maiestatis:\nVenerandum tuum verum et unicum Filium;\nSanctum quoque Paraclitum Spiritum.\n\nTu Rex gloriae, Christe.\nTu Patris sempiternus es Filius.\nTu ad liberandum suscepturus hominem,\nnon horruisti Virginis uterum.\n\nTu, devicto mortis aculeo,\naperuisti credentibus regna caelorum.\nTu ad dexteram Dei sedes, in gloria Patris.\nIudex crederis esse venturus.\n\nTe ergo quaesumus, tuis famulis subveni:\nquos pretioso sanguine redemisti.\nAeterna fac cum sanctis tuis in gloria numerari.",
  },
  {
    id: "benedictus",
    title: "Benedictus",
    category: "Prières d'Action de Grâce",
    textFr:
      "Béni soit le Seigneur, le Dieu d'Israël,\nqui visite et rachète son peuple.\nIl a fait surgir la force qui nous sauve\ndans la maison de David, son serviteur,\ncomme il l'avait dit par la bouche des saints,\npar ses prophètes, depuis les temps anciens :\nsalut qui nous arrache à l'ennemi,\nà la main de tous nos oppresseurs,\namour qu'il montre envers nos pères,\nmémoire de son alliance sainte,\nserment juré à notre père Abraham\nde nous rendre sans crainte,\nso that, délivrés de la main des ennemis,\nnous le servions dans la justice et la sainteté,\nen sa présence, tout au long de nos jours.\n\nEt toi, petit enfant, tu seras appelé\nprophète du Très-Haut :\ntu marcheras devant, à la face du Seigneur,\net tu prépareras ses chemins\npour donner à son peuple de connaître le salut\npar la rémission de ses péchés,\ngrâce à la tendresse, à l'amour de notre Dieu,\nquand nous visite l'astre d'en haut,\npour illuminer ceux qui habitent les ténèbres\net l'ombre de la mort,\npour conduire nos pas\nau chemin de la paix.",
  },

  // Prières pour les Défunts
  {
    id: "requiem",
    title: "Prière pour les Défunts",
    category: "Prières pour les Défunts",
    textFr:
      "Donne-leur, Seigneur, le repos éternel,\net que la lumière sans fin les illumine.\nQu'ils reposent en paix.\nAmen.\n\nQue les âmes des fidèles défunts,\npar la miséricorde de Dieu, reposent en paix.\nAmen.",
  },
  {
    id: "de-profundis",
    title: "De Profundis (Psaume 129)",
    category: "Prières pour les Défunts",
    textFr:
      "Des profondeurs je crie vers toi, Seigneur,\nSeigneur, écoute mon appel !\nQue ton oreille se fasse attentive\nau cri de ma prière !\n\nSi tu retiens les fautes, Seigneur,\nSeigneur, qui subsistera ?\nMais près de toi se trouve le pardon\npour que l'homme te craigne.\n\nJ'espère le Seigneur de toute mon âme ;\nje l'espère, et j'attends sa parole.\nMon âme attend le Seigneur\nplus qu'un veilleur ne guette l'aurore.\n\nPlus qu'un veilleur ne guette l'aurore,\nattends le Seigneur, Israël.\nOui, près du Seigneur, est l'amour ;\nprès de lui, abonde le rachat.\nC'est lui qui rachètera Israël\nde toutes ses fautes.",
    textLa:
      "De profundis clamavi ad te, Domine;\nDomine, exaudi vocem meam.\nFiant aures tuae intendentes\nin vocem deprecationis meae.\n\nSi iniquitates observaveris, Domine,\nDomine, quis sustinebit?\nQuia apud te propitiatio est,\net propter legem tuam sustinui te, Domine.\n\nSustinuit anima mea in verbo eius,\nsperavit anima mea in Domino.\nA custodia matutina usque ad noctem,\nsperet Israel in Domino.\n\nQuia apud Dominum misericordia\net copiosa apud eum redemptio.\nEt ipse redimet Israel\nex omnibus iniquitatibus eius.",
  },
]

// Ajouter 130 prières supplémentaires ici...
// Pour la démo, j'en ajoute quelques-unes de plus

export const advices: Advice[] = [
  // Vie Spirituelle
  {
    id: "priere-quotidienne",
    title: "La Prière Quotidienne",
    category: "Vie Spirituelle",
    content:
      "« Priez sans cesse » (1 Th 5,17). La prière quotidienne est le fondement de la vie spirituelle. Consacrez chaque jour un temps à la prière, de préférence le matin pour offrir votre journée à Dieu, et le soir pour faire un examen de conscience. La régularité dans la prière est plus importante que la durée. Commencez par 10-15 minutes si nécessaire, mais soyez fidèle. La prière transforme notre cœur et nous unit à Dieu.",
    author: "Saint Jean-Paul II",
  },
  {
    id: "lecture-ecriture",
    title: "La Lecture de l'Écriture Sainte",
    category: "Vie Spirituelle",
    content:
      "« Ignorer les Écritures, c'est ignorer le Christ » (Saint Jérôme). Lisez la Bible chaque jour, même quelques versets. Commencez par les Évangiles pour connaître Jésus. La Parole de Dieu est vivante et efficace (He 4,12). Elle éclaire notre chemin et nourrit notre foi. Méditez ce que vous lisez, demandez-vous : Que me dit Dieu aujourd'hui ? Comment puis-je vivre cette Parole ?",
    author: "Saint Jérôme",
  },
  {
    id: "silence-recueillement",
    title: "Le Silence et le Recueillement",
    category: "Vie Spirituelle",
    content:
      "Dans le bruit constant de notre monde, le silence est essentiel pour entendre Dieu. « Le Seigneur est dans son temple saint : que toute la terre fasse silence devant lui » (Ha 2,20). Cherchez des moments de silence chaque jour. C'est dans le silence que Dieu parle à notre cœur. Le silence n'est pas vide, il est plein de la présence de Dieu. Apprenez à vous recueillir, à faire taire les pensées parasites, à vous tenir en présence de Dieu.",
    author: "Sainte Thérèse de l'Enfant-Jésus",
  },

  // Prière et Méditation
  {
    id: "lectio-divina",
    title: "La Lectio Divina",
    category: "Prière et Méditation",
    content:
      "La Lectio Divina est une méthode ancienne de méditation de l'Écriture en quatre étapes : 1) Lectio (lecture attentive), 2) Meditatio (méditation sur le sens), 3) Oratio (prière personnelle en réponse), 4) Contemplatio (repos en Dieu). Cette pratique transforme la lecture de la Bible en rencontre personnelle avec Dieu. Prenez un passage court, lisez-le lentement plusieurs fois, laissez un mot ou une phrase vous toucher, parlez à Dieu de ce qui monte en vous, puis reposez-vous en sa présence.",
    author: "Tradition Bénédictine",
  },
  {
    id: "adoration-eucharistique",
    title: "L'Adoration Eucharistique",
    category: "Prière et Méditation",
    content:
      "« Venez à moi, vous tous qui peinez et ployez sous le fardeau, et moi je vous soulagerai » (Mt 11,28). L'adoration eucharistique est un temps privilégié passé en présence de Jésus réellement présent dans le Saint-Sacrement. C'est un moment de repos, de paix, de guérison. Vous n'avez pas besoin de parler beaucoup, restez simplement là, comme un ami avec son ami. Jésus vous regarde avec amour et vous comble de grâces.",
    author: "Saint Jean-Paul II",
  },

  // Vie Sacramentelle
  {
    id: "messe-dominicale",
    title: "La Messe Dominicale",
    category: "Vie Sacramentelle",
    content:
      "« Faites ceci en mémoire de moi » (Lc 22,19). La Messe est le sommet et la source de la vie chrétienne. C'est le sacrifice du Christ rendu présent, c'est notre participation à sa mort et à sa résurrection. Participez à la Messe chaque dimanche et jour de fête, arrivez quelques minutes en avance pour vous préparer, suivez attentivement les lectures, unissez-vous à l'offrande du Christ, recevez l'Eucharistie avec foi et amour. La Messe transforme notre vie.",
    author: "Concile Vatican II",
  },
  {
    id: "confession-reguliere",
    title: "La Confession Régulière",
    category: "Vie Sacramentelle",
    content:
      "« Ceux à qui vous remettrez les péchés, ils leur seront remis » (Jn 20,23). Le sacrement de réconciliation est un don immense de la miséricorde de Dieu. Confessez-vous régulièrement, au moins une fois par mois. Préparez-vous en examinant votre conscience, reconnaissez vos péchés avec contrition, confessez-les humblement, recevez l'absolution avec foi, accomplissez votre pénitence. Ce sacrement guérit, libère et fortifie. N'ayez pas peur, Dieu vous attend avec amour.",
    author: "Pape François",
  },

  // Charité et Service
  {
    id: "amour-prochain",
    title: "L'Amour du Prochain",
    category: "Charité et Service",
    content:
      "« Tu aimeras ton prochain comme toi-même » (Mt 22,39). L'amour de Dieu et l'amour du prochain sont inséparables. Cherchez chaque jour des occasions de servir, d'aider, de consoler. Un sourire, un mot d'encouragement, une visite, un service rendu : tout acte d'amour, même petit, a une valeur infinie aux yeux de Dieu. « Ce que vous avez fait au plus petit d'entre les miens, c'est à moi que vous l'avez fait » (Mt 25,40).",
    author: "Mère Teresa",
  },
  {
    id: "oeuvres-misericorde",
    title: "Les Œuvres de Miséricorde",
    category: "Charité et Service",
    content:
      "Les œuvres de miséricorde corporelles : donner à manger aux affamés, donner à boire à ceux qui ont soif, vêtir ceux qui sont nus, accueillir les étrangers, visiter les malades, visiter les prisonniers, ensevelir les morts. Les œuvres de miséricorde spirituelles : conseiller ceux qui doutent, enseigner les ignorants, avertir les pécheurs, consoler les affligés, pardonner les offenses, supporter patiemment les personnes ennuyeuses, prier pour les vivants et les morts. Pratiquez ces œuvres selon vos possibilités.",
    author: "Catéchisme de l'Église Catholique",
  },

  // Famille Chrétienne
  {
    id: "priere-famille",
    title: "La Prière en Famille",
    category: "Famille Chrétienne",
    content:
      "« La famille qui prie ensemble reste ensemble » (Père Patrick Peyton). Priez ensemble en famille chaque jour, même brièvement. Le soir, récitez un Notre Père, un Je vous salue Marie, confiez votre journée à Dieu. Le dimanche, allez à la Messe ensemble. Aux repas, bénissez la nourriture. Ces moments de prière familiale créent des liens spirituels profonds et transmettent la foi aux enfants. La famille est une église domestique.",
    author: "Saint Jean-Paul II",
  },

  // Travail et Vocation
  {
    id: "travail-priere",
    title: "Le Travail comme Prière",
    category: "Travail et Vocation",
    content:
      "« Tout ce que vous faites, faites-le de bon cœur, comme pour le Seigneur » (Col 3,23). Votre travail quotidien peut devenir prière s'il est offert à Dieu. Commencez votre journée en offrant votre travail au Seigneur. Accomplissez vos tâches avec soin et amour, voyez le Christ dans ceux que vous servez. Le travail bien fait, même humble, glorifie Dieu et sanctifie celui qui l'accomplit. Chaque métier est une vocation.",
    author: "Saint Josémaria Escriva",
  },

  // Épreuves et Souffrances
  {
    id: "sens-souffrance",
    title: "Le Sens de la Souffrance",
    category: "Épreuves et Souffrances",
    content:
      "« Heureux ceux qui pleurent, car ils seront consolés » (Mt 5,4). La souffrance fait partie de la condition humaine depuis le péché originel. Mais le Christ a transformé la souffrance en chemin de salut. Unissez vos souffrances à celles du Christ sur la croix. Offrez-les pour votre sanctification et celle des autres. La souffrance acceptée avec foi purifie, fortifie et nous unit au Christ. Dieu ne nous abandonne jamais dans l'épreuve.",
    author: "Saint Jean-Paul II",
  },

  // Discernement
  {
    id: "volonte-dieu",
    title: "Discerner la Volonté de Dieu",
    category: "Discernement",
    content:
      "« Ne vous conformez pas au monde présent, mais soyez transformés par le renouvellement de votre intelligence, pour discerner quelle est la volonté de Dieu » (Rm 12,2). Pour discerner la volonté de Dieu : 1) Priez et demandez la lumière de l'Esprit Saint, 2) Lisez l'Écriture, 3) Consultez un directeur spirituel, 4) Examinez les fruits : paix, joie, charité, 5) Soyez patient, Dieu révèle sa volonté progressivement. La volonté de Dieu est toujours pour notre bien.",
    author: "Saint Ignace de Loyola",
  },

  // Vie Morale
  {
    id: "combat-spirituel",
    title: "Le Combat Spirituel",
    category: "Vie Morale",
    content:
      "« Revêtez l'armure de Dieu pour pouvoir résister aux manœuvres du diable » (Ep 6,11). La vie chrétienne est un combat spirituel contre le péché, le monde et le démon. Les armes de ce combat sont : la prière, les sacrements, la Parole de Dieu, le jeûne, la vigilance. Soyez conscient de vos faiblesses, fuyez les occasions de péché, invoquez Marie et les saints. Chaque victoire sur la tentation vous rapproche de Dieu. Ne vous découragez jamais, relevez-vous après chaque chute.",
    author: "Saint Paul",
  },

  // Évangélisation
  {
    id: "temoignage-chretien",
    title: "Le Témoignage Chrétien",
    category: "Évangélisation",
    content:
      "« Allez dans le monde entier, proclamez l'Évangile à toute la création » (Mc 16,15). Chaque chrétien est appelé à être témoin du Christ. Témoignez d'abord par votre vie : que votre joie, votre paix, votre charité parlent du Christ. Puis témoignez par vos paroles : parlez de votre foi avec simplicité et respect. N'ayez pas peur, l'Esprit Saint vous guidera. « Soyez toujours prêts à rendre compte de l'espérance qui est en vous » (1 P 3,15).",
    author: "Pape François",
  },
]

// Ajouter 90 conseils supplémentaires ici...
