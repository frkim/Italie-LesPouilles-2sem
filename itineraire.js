const aeroport = "Aéroport de Bari";
const etapes = [
  {
    titre: "Bari",
    region: "Terra di Bari",
    image: "bari",
    logement: "Appartement près de Bari Centrale",
    jours: [
      {
        titre: "Première focaccia à Bari Vecchia",
        programme: "À l’aéroport de Bari, prendre le train pour Bari Centrale et déposer les valises. Descendre la via Sparano jusqu’à la vieille ville. Acheter une focaccia aux tomates à partager sur les marches de la piazza Mercantile, puis rejoindre le front de mer par le fort Sant’Antonio.",
      },
      {
        titre: "Des orecchiette aux barques du port",
        programme: "Passer sous l’Arco Basso en matinée : devant leurs portes, les habitantes façonnent parfois les orecchiette à la main. Demander avant de photographier. Visiter la basilique San Nicola puis déjeuner de pâtes aux cime di rapa. En fin de journée, longer le vieux port jusqu’à la plage de Pane e Pomodoro et rentrer en bus.",
      },
    ],
  },
  {
    titre: "Monopoli & Polignano",
    region: "Côte adriatique",
    image: "monopoli",
    logement: "Appartement avec parking à Monopoli",
    jours: [
      {
        titre: "Le port bleu de Monopoli",
        trajet: [aeroport, "Monopoli"], km: 65, minutes: 65,
        programme: "Reprendre le train vers l’aéroport et récupérer la voiture. À Monopoli, se garer hors des remparts et partir à pied par la Porta Vecchia. Suivre le chemin de ronde jusqu’au château Charles Quint. À l’heure dorée, retrouver les gozzi, ces barques bleues amarrées au Porto Antico. Dîner de poisson sur la piazza Garibaldi.",
      },
      {
        titre: "Au-dessus de Lama Monachile",
        trajet: ["Monopoli", "Polignano a Mare", "Monopoli"], km: 22, minutes: 40,
        programme: "Partir tôt pour voir la crique depuis le pont de la via Traiana, puis chercher les poèmes peints sur les marches du centre historique de Polignano. Réserver à quatre une sortie en bateau vers les grottes si la mer le permet. Sinon, gagner à pied la statue de Domenico Modugno et goûter le caffè speciale local, à la liqueur d’amande.",
      },
    ],
  },
  {
    titre: "Vallée d’Itria",
    region: "Pays des trulli",
    image: "trulli",
    logement: "Trullo à deux chambres près de Locorotondo",
    jours: [
      {
        titre: "Sous terre à Castellana",
        trajet: ["Monopoli", "Grotte di Castellana", "Locorotondo"], km: 45, minutes: 70,
        programme: "Réserver une visite guidée des grottes de Castellana et prévoir des chaussures qui accrochent sur la roche humide. Déjeuner d’une assiette de burrata et de légumes grillés. Poser les sacs dans un trullo, maison de pierre au toit conique, puis suivre la via Nardelli à Locorotondo pour voir la vallée au soleil couchant.",
      },
      {
        titre: "Les toits d’Alberobello",
        trajet: ["Locorotondo", "Alberobello", "Martina Franca", "Locorotondo"], km: 35, minutes: 60,
        programme: "Avant l’arrivée des groupes, traverser le quartier habité d’Aia Piccola en restant dans les ruelles publiques. Comparer les symboles des toits du Rione Monti et visiter le Trullo Sovrano. Après une pause au logement, ressortir à Martina Franca pour la piazza Maria Immacolata et une planche de capocollo à partager.",
      },
      {
        titre: "Ostuni la blanche et Cisternino",
        trajet: ["Locorotondo", "Ostuni", "Cisternino", "Locorotondo"], km: 60, minutes: 90,
        programme: "À Ostuni, monter de la piazza della Libertà à la cathédrale entre les murs blanchis à la chaux. Depuis les remparts, repérer la mer au-delà des oliviers. Prévoir une lessive et un après-midi tranquille. Le soir à Cisternino, choisir des bombette, petits roulés de viande que le boucher fait griller sur place.",
      },
    ],
  },
  {
    titre: "Lecce",
    region: "Salento baroque",
    image: "lecce",
    logement: "Appartement hors de la ZTL à Lecce",
    jours: [
      {
        titre: "Les dunes de Torre Guaceto",
        trajet: ["Locorotondo", "Punta Penna Grossa", "Lecce"], km: 125, minutes: 120,
        programme: "Vérifier la veille les accès à la réserve de Torre Guaceto et le fonctionnement des navettes. Depuis le parking de Punta Penna Grossa, suivre les sentiers autorisés jusqu’au littoral, sans traverser les dunes. Pique-niquer puis rejoindre Lecce. Si l’accès est fermé, filer directement à Lecce et visiter le musée Castromediano.",
      },
      {
        titre: "Bestiaire de pierre et pasticciotti",
        programme: "Laisser la voiture au parking. Commencer par un pasticciotto à la crème et un café glacé au lait d’amande. Devant Santa Croce, chacun choisit un animal sculpté à faire deviner aux autres. Rejoindre l’amphithéâtre romain de la piazza Sant’Oronzo. Après la pause de midi, pousser la porte d’un atelier de papier mâché et finir sur la piazza del Duomo illuminée.",
      },
    ],
  },
  {
    titre: "Otrante",
    region: "Salento adriatique",
    image: "otrante",
    logement: "B&B à Otrante, deux chambres",
    jours: [
      {
        titre: "Les rochers de Sant’Andrea",
        trajet: ["Lecce", "Torre Sant’Andrea", "Otranto"], km: 55, minutes: 75,
        programme: "Prendre la route de la côte et observer les aiguilles de calcaire de Torre Sant’Andrea depuis les points de vue ouverts, à distance du bord. À Otrante (Otranto en italien), déposer les bagages puis entrer par la Porta Alfonsina. Repérer l’arbre de vie sur la mosaïque de la cathédrale et dîner sur les remparts.",
      },
      {
        titre: "Entre le phare et les grottes de Castro",
        trajet: ["Otranto", "Punta Palascìa", "Castro Marina", "Otranto"], km: 55, minutes: 90,
        programme: "Emporter de l’eau pour la descente à pied vers le phare de Punta Palascìa et la remontée sans ombre. Suivre ensuite la côte vers Castro. Selon la houle et les visites proposées, découvrir la Grotta Zinzulusa ou monter dans la vieille ville de Castro. Rentrer à Otrante pour une glace sur le port.",
      },
    ],
  },
  {
    titre: "Gallipoli & Leuca",
    region: "Mer Ionienne",
    image: "gallipoli",
    logement: "Appartement côté ville neuve à Gallipoli",
    jours: [
      {
        titre: "Le bout du talon de la botte",
        trajet: ["Otranto", "Santa Maria di Leuca", "Gallipoli"], km: 110, minutes: 150,
        programme: "Rejoindre Santa Maria di Leuca à la pointe du Salento. Du parvis du sanctuaire, contempler le port et le grand escalier de la cascade monumentale, rarement en eau. Après le déjeuner, remonter la côte ionienne jusqu’à Gallipoli. Traverser le pont à pied et attendre le coucher du soleil à la plage de la Purità.",
      },
      {
        titre: "Une journée au rythme de Gallipoli",
        programme: "Matinée libre sans voiture : plage de la Purità si la baignade est autorisée, ou balade parmi les étals du marché aux poissons. Se retrouver à quatre pour déjeuner, puis visiter la cathédrale Sant’Agata et un ancien moulin à huile souterrain. Préparer les valises avant un dernier dîner de fruits de mer.",
      },
      {
        titre: "Retour à Bari",
        trajet: ["Gallipoli", "Lecce", "Brindisi", aeroport], km: 210, minutes: 165,
        programme: "Prévoir un vol en fin de journée. Remonter par les voies rapides via Lecce et Brindisi, avec une marge pour les ralentissements autour de Bari, le plein et la restitution du véhicule. Respecter l’heure d’arrivée conseillée par la compagnie. Pour un vol matinal, remplacer l’après-midi et la nuit du jour 13 par un retour et une nuit près de l’aéroport.",
      },
    ],
  },
];
