import type { ToranpuStrings } from "./strings.ts";

/** Toranpu's words in French: the same names as the English table in `strings.data.ts`. */
export const FR: ToranpuStrings = {
  gameHearts: "Cœurs",
  gameSpades: "Spades",
  gameEuchre: "Euchre",
  gameCribbage: "Cribbage",
  gameOhHell: "Oh Hell",
  gameCrazyEights: "Huit américain",
  gameGoFish: "Pige dans le lac",
  gameBigTwo: "Big Two",
  gamePresident: "Président",
  gameGinRummy: "Gin Rummy",
  gameWar: "Bataille",
  gameStackUp: "Empilement",
  offerStackUpPlay: "Jouer le {card} de {from} sur la pile {pile}",
  offerStackUpPut: "Mettre le {card} sur votre défausse {pile}",
  didStackUpPlay: "joue le {card} de {from} sur la pile {pile}",
  didStackUpPut: "met le {card} sur la défausse {pile}",
  stackUpFromHand: "votre main",
  stackUpFromStock: "votre réserve",
  stackUpFromDiscard: "la défausse {n}",
  pageStackUpPile: "Pile {n}",
  pageStackUpDiscards: "Vos défausses",
  pageStackUpStock: "réserve : {n}",
  pageStackUpDraw: "À piocher : {n}",
  cardStackUpWild: "joker",
  saysHearts:
    "Évitez les cœurs et la dame de pique. Passez trois cartes, suivez la couleur; le plus petit pointage l'emporte.",
  saysSpades:
    "Les partenaires assis face à face annoncent ensemble leurs levées. Le pique est toujours atout.",
  saysEuchre:
    "Quatre joueurs en équipes, cinq cartes chacun. Les deux valets de même couleur que l'atout (rouge ou noire) sont les plus forts.",
  saysCribbage:
    "Mettez deux cartes dans le crib, jouez jusqu'à trente et un, puis comptez les quinze, les paires et les suites.",
  saysOhHell:
    "Annoncez exactement le nombre de levées que vous ferez. Les mains passent d'une carte à sept, et l'annonce du donneur ne peut pas rendre le total égal au nombre de levées.",
  saysCrazyEights:
    "Jouez la même couleur ou la même valeur. Les 8 se jouent sur n'importe quoi et permettent de choisir la couleur suivante.",
  saysGoFish:
    "Demandez une valeur à un joueur. Formez des séries de quatre. Si l'autre n'en a pas, pigez dans le lac.",
  saysBigTwo:
    "Battez la combinaison jouée avec une carte seule, une paire, un brelan ou une main de cinq cartes. Les 2 sont les plus forts.",
  saysPresident:
    "Débarrassez-vous de vos cartes en premier pour devenir Président. Le dernier à sortir cède ses meilleures cartes.",
  saysGinRummy:
    "Piochez et défaussez pour former des groupes et des suites, puis frappez quand vos cartes isolées valent peu.",
  saysWar:
    "Chacun retourne sa carte du dessus et la plus forte remporte les deux. Une égalité, c'est la bataille : trois cartes face cachée, une face visible. Gagnez toutes les cartes, ou détenez-en le plus quand il n'y a plus de tours.",
  saysStackUp:
    "Posez les cartes de 1 à 12 dans l'ordre sur quatre piles communes, à partir de votre main, de votre réserve et de vos défausses. Le premier à vider sa réserve gagne.",
  suitS: "pique",
  suitH: "cœur",
  suitD: "carreau",
  suitC: "trèfle",
  rank1: "as",
  rank11: "valet",
  rank12: "dame",
  rank13: "roi",
  cardName: "{rank} de {suit}",
  offerPlay: "Jouer {cards}",
  offerPlaySuit: "Jouer {cards} et choisir {suit}",
  offerPassCards: "Passer {cards}",
  offerPass: "Passer",
  offerCrib: "Mettre {cards} dans le crib",
  offerGive: "Donner {cards}",
  offerDraw: "Piocher",
  offerTakeDiscard: "Prendre la défausse",
  offerDiscard: "Défausser {cards}",
  offerKnock: "Frapper en défaussant {cards}",
  offerOrder: "Faire ramasser la carte",
  offerCall: "Annoncer {suit} comme atout",
  offerBid: "Annoncer {n}",
  offerBidNil: "Annoncer nil",
  offerAsk: "Demander des {rank} à {player}",
  offerTurn: "Retourner les cartes",
  didPlay: "joue {cards}",
  didPlaySuit: "joue {cards} et choisit {suit}",
  didPassCards: "passe {cards}",
  didPass: "passe",
  didCrib: "met {cards} dans le crib",
  didGive: "donne {cards}",
  didDraw: "pioche",
  didTakeDiscard: "prend la défausse",
  didDiscard: "défausse {cards}",
  didKnock: "frappe en défaussant {cards}",
  didOrder: "fait ramasser la carte",
  didCall: "annonce {suit} comme atout",
  didBid: "annonce {n}",
  didBidNil: "annonce nil",
  didAsk: "demande des {rank} à {player}",
  didTurn: "retourne les cartes",
  hidPassCards: "passe des cartes : {n}",
  hidCrib: "met des cartes dans le crib : {n}",
  hidGive: "donne des cartes : {n}",
  recordHead: "{game} à {n}, graine {seed} : {players}",
  recordOver: "Partie terminée. Victoire : {players}.",
  recordGoing: "Partie en cours. À {player} de jouer.",
  listJoin: ", ",
  seatName: "Place {n}",
  cliUsage: `Utilisation : toranpu <commande> [options]

Un paquet de cartes et douze jeux de cartes; chaque donne vient d'une graine.

  toranpu games                     douze jeux; ajoutez des mots pour chercher
  toranpu deal --seed 42            quatre mains de 13 cartes (selon la graine)
  toranpu deal -n 2 -e 5 -s 42      deux mains de 5 cartes, et le reste
  toranpu deal hearts --seed 42     la première donne d'un jeu, place par place
  toranpu play euchre --seed 42     des ordinateurs jouent une partie; qui gagne
  toranpu play hearts -s 42 --text  idem, avec chaque coup en mots
  toranpu check saved.json          est-ce une partie sauvegardée? (ou --stdin)

Options :
  -s, --seed <n>       un nombre entier à partir de 1; même graine, mêmes cartes
  -p, --players <n>    nombre de joueurs (par défaut, celui du jeu)
      --size <n>       durée de la partie, selon le jeu (voir games)
  -n, --hands <n>      deal : nombre de mains (4 par défaut)
  -e, --each <n>       deal : cartes par main (tout le jeu par défaut)
      --text           play : affiche chaque coup en mots
  -j, --json           affiche du JSON (format 1)
      --csv            affiche du CSV
      --stdin          check : lit la partie sauvegardée sur l'entrée standard
      --lang <code>    en, ja ou fr (par défaut : la langue du système)
      --no-color       aucune couleur (NO_COLOR est aussi respecté)
  -h, --help           cette aide
  -v, --version        la version

Sans graine, une graine est tirée et indiquée sur la sortie d'erreur, afin que
l'exécution puisse être répétée. Codes de sortie : 0 terminé, 1 ce qui était
demandé n'a pu être fait (une partie sauvegardée invalide), 2 commande erronée.
`,
  cliUnknown: "option inconnue {part}",
  cliNeeds: "{part} demande une valeur",
  cliTryHelp: "Essayez `toranpu --help`.",
  cliNoCommand:
    "« {part} » n'est pas une commande. Les commandes sont games, deal, play et check",
  cliNoGame: "aucun jeu ne s'appelle « {part} ». `toranpu games` les énumère",
  cliSeedBad: "--seed demande un nombre entier de 1 à 2147483647",
  cliPlayersBad: "{game} se joue de {fewest} à {most} joueurs",
  cliSizeBad: "{game} se joue selon l'une de ces durées : {sizes}",
  cliHandsBad: "il y a 52 cartes : impossible de distribuer (mains : {hands}, cartes par main : {each})",
  cliLangBad: "--lang accepte en, ja ou fr",
  cliBoth: "--json et --csv, c'est l'un ou l'autre",
  cliFresh: "graine {seed} (ajoutez --seed {seed} pour refaire la même chose)",
  cliGameLine: "{name} ({players} joueurs; {sizes}) : {says}",
  cliHand: "{name} : {cards}",
  cliRest: "Restantes : {cards}",
  cliTurned: "Face visible : {cards}",
  cliNoSave:
    "aucune partie sauvegardée à vérifier : indiquez un fichier, ou fournissez-en une avec --stdin",
  cliNotSaved:
    "ce n'est pas une partie sauvegardée valide : elle ne peut pas être rejouée selon les règles",
  cliSavedOver: "{game} à {n}, graine {seed}. Coups : {moves}. Terminée. Victoire : {players}.",
  cliSavedGoing: "{game} à {n}, graine {seed}. Coups : {moves}. En cours : à {player} de jouer.",
  cliPlayed: "{game} à {n}, graine {seed}. Coups : {moves}. Victoire : {players}.",
  cliScores: "Pointages : {scores}",
  pagePitch:
    "Un paquet de cartes et douze jeux de cartes à jouer contre l'ordinateur. Choisissez un jeu et jouez une donne.",
  pageName: "« Toranpu » est le mot japonais courant pour désigner un jeu de cartes.",
  pageNameLink: "À propos du nom (en anglais)",
  pageFoot:
    "Chaque donne vient de sa graine : une graine se partage. Rien ne quitte cet appareil.",
  pageChoose: "Choisissez un jeu",
  pagePlayers: "Joueurs",
  pageSeed: "Graine",
  pageDeal: "Distribuer",
  pageYourHand: "Votre main",
  pageYou: "Vous",
  pageComputer: "ordinateur",
  pageCards: "cartes : {n}",
  pageScore: "pointage {n}",
  pageBid: "annonce {n}",
  pageTricks: "levées : {n}",
  pageBooks: "séries : {n}",
  pageTrick: "Levée",
  pageLastTrick: "Dernière levée, remportée par {player}",
  pageToBeat: "À battre ({player})",
  pageCount: "Compte {n}",
  pageDiscard: "Défausse",
  pageSuitToFollow: "Couleur à suivre",
  pageTurnedUp: "Carte retournée",
  pageTrump: "Atout",
  pageStarter: "Carte de départ",
  pageStock: "Pioche : {n}",
  pageWarTurn: "Tour",
  pageWarTook: "{player} prend {n} cartes",
  pageWarWars: " · bataille ×{n}",
  pageWarDraw: "Aucun des deux n'a pu finir la bataille : partie nulle",
  pageThinking: "{player} réfléchit…",
  pageYourTurn: "À vous de jouer.",
  pageYourTurnPick: "À vous de jouer : choisissez une carte, puis ce que vous voulez faire.",
  pageYourTurnPass: "À vous de jouer : choisissez {n} cartes à passer.",
  pageYourTurnCrib: "À vous de jouer : choisissez deux cartes pour le crib.",
  pageYourTurnGive: "À vous de jouer : choisissez les cartes à donner (nombre : {n}).",
  pageOver: "Partie terminée. Victoire : {players}.",
  pageLog: "Ce qui s'est passé",
  pageLogStart: "{game} à {n}, graine {seed}.",
  pageRules: "Les règles (en anglais)",
  pageDeck: "Le jeu de cartes seul",
  pageDeckNote:
    "Cinquante-deux cartes, mélangées à partir de la graine et distribuées une à une autour de la table. La même graine donne toujours cet ordre.",
  pageShuffle: "Mélanger",
  pageHands: "Mains",
  pageEach: "Cartes par main",
  pageSeatAfter: "Chaque place après",
  pageMs: "{n} ms",
  pageDeckCode: "Tout le jeu en une ligne, une lettre par carte",
  pageLeft: "Restantes : {n}",
  pageKeep: "Conserver cette partie, et en charger une",
  pageKeepNote:
    "Une partie sauvegardée ne contient que sa configuration, sa graine et ses coups. Au chargement, chaque coup est rejoué selon les règles, donc une sauvegarde comportant un coup interdit est refusée.",
  pageAsCode: "Code",
  pageAsJson: "JSON",
  pageAsText: "Texte",
  pageAsCsv: "CSV",
  pageCopy: "Copier",
  pageCopied: "Copié",
  pageCopyFailed: "Sélectionnez-le et copiez-le",
  pagePaste: "Charger une partie",
  pagePasteHint: "Collez le code ou le JSON d'une partie",
  pageRead: "Charger",
  pageReadBad:
    "Ce n'est pas une partie sauvegardée valide : elle ne peut pas être rejouée selon les règles.",
  pageApi: "API (en anglais)",
  pageApiIntro:
    "Chaque export de chaque point d'entrée, avec sa signature et son commentaire de documentation. Généré à partir du code source lors de la génération du site.",
  pageBack: "Retour à la table",
  pageDeckSeed: "Graine du jeu",
  pageToPlay: "À {player} de jouer.",
  pageSound: "Son",
  pageSounds: "Sons de cartes",
  pageSoundsNote:
    "Des enregistrements de vraies cartes, joués seulement quand vous les activez. Touchez un son pour l'entendre. Le bouton Son, près de Distribuer, les joue à la table pendant la partie.",
  pageSoundShuffle: "Mélanger",
  pageSoundDeal: "Distribuer",
  pageSoundFlip: "Retourner",
  pageSoundPlay: "Jouer une carte",
  pageSoundGather: "Rassembler",
  pageSoundFan: "Éventail",
  pageBacks: "Dos de cartes",
  pageBacksNote:
    "Trois dos dessinés pour Toranpu, pour n'importe quel jeu de cartes : un rouge classique, un bleu classique et de l'encre à pois. Donnez à l'un votre propre couleur ou un mot en son centre.",
  pageBackClassicRed: "Rouge classique",
  pageBackClassicBlue: "Bleu classique",
  pageBackInkDots: "Encre à pois",
  pageBackColour: "Couleur",
  pageBackOwnColour: "Sa propre couleur",
  pageBackMark: "Mots au centre",
  cardRedJoker: "joker rouge",
  cardBlackJoker: "joker noir",
  cardRulesHearts: "carte de règles, Cœurs",
  cardRulesSpades: "carte de règles, Spades",
  cardBlank: "carte vierge",
  rulesHeartsTitle: "CŒURS",
  rulesHearts:
    "Passez 3 cartes, puis jouez\nSuivez la couleur si possible\nChaque cœur : 1 point\nDame de pique : 13\nLe moins de points gagne",
  rulesSpadesTitle: "SPADES",
  rulesSpades:
    "Annoncez vos levées\nSuivez la couleur si possible\nLe pique est toujours atout\nAnnonce réussie : 10 par levée\nAnnonce ratée : vous la perdez",
  pageBranding: "Votre propre image de marque",
  pageBrandingNote:
    "Vos propres dos de cartes, vos propres faces pour les cartes standard et des cartes qu'aucun jeu ne contient, le tout dessiné et retourné par Toranpu. Les exemples ont été créés pour cette démo : un jeu de territoires, où chaque carte montre un lieu avec un soldat, un cheval ou un canon. Toutes les illustrations ont été dessinées pour cette démo.",
  pageBrandingTurn: "Les retourner",
  pageBrandingTerritories:
    "Des cartes qu'aucun jeu ne contient, issues d'un modèle enregistré par la page",
  pageBrandingKings:
    "Faces des cartes standard : seuls les rois ont une illustration personnalisée; les autres cartes sont en version simple",
  pageBrandingBacks:
    "Dos : des couleurs et un logo, votre propre illustration, une image, ou les couleurs et les mots de la page",
  pageBrandingSlot:
    "Une face et un dos placés dans la carte, et une face dessinée par une fonction",
  pageDesigns: "Modèles de cartes",
  pageDesignsNote:
    "Simple est dessiné pour Toranpu et c'est le choix par défaut. Quatre couleurs rend les carreaux bleus et les trèfles verts. Le modèle anglais est le jeu traditionnel, ses rois, dames et valets dessinés par Dmitry Fomin et versés dans le domaine public. Réaliste est le jeu de Byron Knoll, du domaine public, avec les rois, dames et valets de Fomin.",
  pageDesignPlain: "Simple",
  pageDesignFourColour: "Quatre couleurs",
  pageDesignEnglish: "Modèle anglais",
  pageDesignRealistic: "Réaliste",
  cardFaceDown: "une carte, face cachée",
  cardMarked: "{card}, avec une marque",
  pageOneCard: "Une carte sur n'importe quelle page",
  pageOneCardNote:
    "Une carte sous forme d'élément, dans le modèle et le dos choisis plus haut : touchez-la pour la retourner. Ou sous forme d'image, par son adresse sur ce site ou en URL de données.",
  pageCardPick: "Carte",
  pageAsElement: "En élément",
  pageAsPicture: "En image",
  handLabel: "Main : {cards}",
  handFaceDown: "une main face cachée, cartes : {n}",
  handScrunched: "une main de cartes, alignées en pile, face cachée",
  handSquared: "une main de cartes, alignées en pile, {card} sur le dessus",
  pageHide: "Commandes de la main",
  pageHideNote:
    "Tout ce que vous pouvez faire avec une main de cartes sur la page. Retournez-la face cachée, d'un coup ou une carte après l'autre, ou retournez des cartes choisies. Rassemblez-la en un paquet qui ne dit jamais combien de cartes il contient, ou séparez-la à une carte pour la faire ressortir. Triez-la, regroupez-la, mélangez-la, jetez une carte ou remplacez-en une, et marquez une carte pour la suivre pendant qu'elle est face cachée.",
  pageHideAll: "Face cachée",
  pageHideOneByOne: "Une par une",
  pageShowHand: "Face visible",
  pageScrunch: "Serrer",
  pageSpread: "Étaler",
  pageMix: "Mélanger",
  pageToss: "Jeter une carte",
  pageReplace: "Remplacer une carte",
  pageLands: "La nouvelle carte va",
  pageAtEnd: "à la fin",
  pageAtFront: "au début",
  pageSort: "Trier",
  pageGroup: "Regrouper par couleur",
  pageUnsort: "Comme distribué",
  pageNewHand: "Une autre main",
  pageRowTurn: "Retourner",
  pageRowGather: "Rassembler",
  pageRowOrder: "Ordre",
  pageRowChange: "Changer",
  pageRowMark: "Marquer et faire pivoter",
  pageWhichCard: "Carte",
  pageToggle: "La retourner",
  pageToggleAll: "Retourner chaque carte",
  pagePart: "Séparer ici",
  pageUnpart: "Refermer",
  pageGroupFace: "Cartes numérotées et figures",
  pageMark: "La marquer",
  pageUnmark: "Effacer les marques",
  pageSpin: "La faire pivoter",
  pageSpinAll: "Tout faire pivoter",
  pageClockwise: "sens horaire",
  pageAnticlockwise: "sens antihoraire",
  pageReveal: "Une main fermée qui s'ouvre d'un toucher",
  pageRevealNote:
    "Au départ, la main est fermée : la carte du dessus est visible et les autres sont en grande partie cachées. Touchez-la pour l'ouvrir en éventail, puis encore pour la refermer.",
  pageClosed: "Degré de fermeture",
  pileFaceDown: "une pile face cachée, cartes : {n}",
  pileFaceUp: "une pile, {card} sur le dessus, cartes : {n}",
  pileEmpty: "une pile vide",
  pagePiles: "Piles en désordre",
  pagePilesNote:
    "Une pioche et une défausse, les cartes sous celle du dessus formant une pile, de bien rangée à très désordonnée. La graine conserve la disposition : quand vous piochez une carte, seul le dessus change.",
  pageMessiness: "Désordre",
  pageTablePanel: "Une table complète sur votre page",
  pageTablePanelNote:
    "N'importe quel jeu, prêt à jouer, dans une seule balise : les places, votre main, les coups possibles, la pioche et la défausse, et des ordinateurs aux autres places. Son tapis prend la couleur choisie dans le menu, et ses cartes et son désordre suivent les choix de cette page.",
  pageTableGame: "Jeu",
  pagePileSeed: "Graine de la pile",
  pageDrawCard: "Piocher une carte",
  pageStockPile: "Pioche",
  embedTurn: "Retourner",
  embedBad:
    "Ce ne sont pas des cartes. Écrivez-les comme AS KH 10D (et JOKER, RULES ou BLANK), ou avec les codes à une lettre du jeu. Une main contient au plus quatre jokers, deux cartes de règles et deux cartes vierges.",
  pageEmbed: "Intégrer une main",
  pageEmbedNote:
    "N'importe quelle main de cartes sur n'importe quelle page Web : écrivez-la avec les codes de cartes, choisissez une taille et copiez l'un des deux extraits de code. L'iframe n'exige aucun script sur votre page; la balise exige une ligne de script.",
  pageEmbedCards: "Cartes",
  pageEmbedSize: "Taille",
  pageSizeSmall: "Petite",
  pageSizeMedium: "Moyenne",
  pageSizeLarge: "Grande",
  pageAsFrame: "En iframe",
  pageAsTag: "En une balise",
};
