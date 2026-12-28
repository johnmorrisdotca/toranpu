# Toranpu's words, in English and French

Made from `src/strings.data.ts` by `pnpm docs:make`; a test fails if the two differ, so this list is never out of date.

**The French has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please
open a *Fix a translation* issue with the string's name. `{n}` and the other braces are filled in when shown.

Names that begin `game` and `says` are the games; `suit`, `rank` and `cardName` are the cards; `offer`, `did` and
`hid` are a move in words (on a button, in a record, and as the rest of the table saw it); `record` is a record of
a game; `cli` is the command line; `page` is the demo.

| Name | English | French |
| --- | --- | --- |
| `gameHearts` | Hearts | Cœurs |
| `gameSpades` | Spades | Spades |
| `gameEuchre` | Euchre | Euchre |
| `gameCribbage` | Cribbage | Cribbage |
| `gameOhHell` | Oh Hell | Oh Hell |
| `gameCrazyEights` | Crazy Eights | Huit américain |
| `gameGoFish` | Go Fish | Pige dans le lac |
| `gameBigTwo` | Big Two | Big Two |
| `gamePresident` | President | Président |
| `gameGinRummy` | Gin Rummy | Gin Rummy |
| `gameWar` | War | Bataille |
| `gameStackUp` | Stack Up | Empilement |
| `offerStackUpPlay` | Play {card} from {from} on pile {pile} | Jouer le {card} de {from} sur la pile {pile} |
| `offerStackUpPut` | Put {card} on your discard pile {pile} | Mettre le {card} sur votre défausse {pile} |
| `didStackUpPlay` | plays {card} from {from} on pile {pile} | joue le {card} de {from} sur la pile {pile} |
| `didStackUpPut` | puts {card} on discard pile {pile} | met le {card} sur la défausse {pile} |
| `stackUpFromHand` | your hand | votre main |
| `stackUpFromStock` | your stock | votre réserve |
| `stackUpFromDiscard` | discard pile {n} | la défausse {n} |
| `pageStackUpPile` | Pile {n} | Pile {n} |
| `pageStackUpDiscards` | Your discards | Vos défausses |
| `pageStackUpStock` | stock: {n} | réserve : {n} |
| `pageStackUpDraw` | To draw: {n} | À piocher : {n} |
| `cardStackUpWild` | Wild | joker |
| `saysHearts` | Avoid hearts and the queen of spades. Pass three cards, follow suit, lowest score wins. | Évitez les cœurs et la dame de pique. Passez trois cartes, suivez la couleur; le plus petit pointage l'emporte. |
| `saysSpades` | Partners across the table bid tricks together. Spades are always trumps. | Les partenaires assis face à face annoncent ensemble leurs levées. Le pique est toujours atout. |
| `saysEuchre` | Five cards each, four players in partnerships. The two jacks of the trump colour are the highest cards. | Quatre joueurs en équipes, cinq cartes chacun. Les deux valets de même couleur que l'atout (rouge ou noire) sont les plus forts. |
| `saysCribbage` | Put two cards in the crib, peg up to thirty-one, then count fifteens, pairs and runs. | Mettez deux cartes dans le crib, jouez jusqu'à trente et un, puis comptez les quinze, les paires et les suites. |
| `saysOhHell` | Bid exactly how many tricks you will take. The hands grow from one card to seven, and the dealer's bid may not make the total equal the number of tricks. | Annoncez exactement le nombre de levées que vous ferez. Les mains passent d'une carte à sept, et l'annonce du donneur ne peut pas rendre le total égal au nombre de levées. |
| `saysCrazyEights` | Match the suit or the rank. Eights are wild and name the next suit. | Jouez la même couleur ou la même valeur. Les 8 se jouent sur n'importe quoi et permettent de choisir la couleur suivante. |
| `saysGoFish` | Ask a player for a rank. Collect books of four. Go fish when they have none. | Demandez une valeur à un joueur. Formez des séries de quatre. Si l'autre n'en a pas, pigez dans le lac. |
| `saysBigTwo` | Beat the cards on the table with singles, pairs, triples or five-card hands. Twos are high. | Battez la combinaison jouée avec une carte seule, une paire, un brelan ou une main de cinq cartes. Les 2 sont les plus forts. |
| `saysPresident` | Play all your cards first to become President. The last player out gives up their best cards. | Débarrassez-vous de vos cartes en premier pour devenir Président. Le dernier à sortir cède ses meilleures cartes. |
| `saysGinRummy` | Draw and discard to make sets and runs, then knock when your deadwood is low. | Piochez et défaussez pour former des groupes et des suites, puis frappez quand vos cartes isolées valent peu. |
| `saysWar` | Both players turn their top card, and the higher card takes both. A tie means war: three cards face down, one up. Win every card, or have the most when the turns run out. | Chacun retourne sa carte du dessus et la plus forte remporte les deux. Une égalité, c'est la bataille : trois cartes face cachée, une face visible. Gagnez toutes les cartes, ou détenez-en le plus quand il n'y a plus de tours. |
| `saysStackUp` | Lay cards 1 to 12 in order on four shared piles, from your hand, your stock and your discards. Play your whole stock pile first to win. | Posez les cartes de 1 à 12 dans l'ordre sur quatre piles communes, à partir de votre main, de votre réserve et de vos défausses. Le premier à vider sa réserve gagne. |
| `suitS` | spades | pique |
| `suitH` | hearts | cœur |
| `suitD` | diamonds | carreau |
| `suitC` | clubs | trèfle |
| `rank1` | ace | as |
| `rank11` | jack | valet |
| `rank12` | queen | dame |
| `rank13` | king | roi |
| `cardName` | {rank} of {suit} | {rank} de {suit} |
| `offerPlay` | Play {cards} | Jouer {cards} |
| `offerPlaySuit` | Play {cards}, calling {suit} | Jouer {cards} et choisir {suit} |
| `offerPassCards` | Pass {cards} | Passer {cards} |
| `offerPass` | Pass | Passer |
| `offerCrib` | Lay {cards} in the crib | Mettre {cards} dans le crib |
| `offerGive` | Give {cards} | Donner {cards} |
| `offerDraw` | Draw | Piocher |
| `offerTakeDiscard` | Take the discard | Prendre la défausse |
| `offerDiscard` | Discard {cards} | Défausser {cards} |
| `offerKnock` | Knock, discarding {cards} | Frapper en défaussant {cards} |
| `offerOrder` | Order it up | Faire ramasser la carte |
| `offerCall` | Call {suit} | Annoncer {suit} comme atout |
| `offerBid` | Bid {n} | Annoncer {n} |
| `offerBidNil` | Bid nil | Annoncer nil |
| `offerAsk` | Ask {player} for {rank} | Demander des {rank} à {player} |
| `offerTurn` | Turn the cards over | Retourner les cartes |
| `didPlay` | plays {cards} | joue {cards} |
| `didPlaySuit` | plays {cards}, calling {suit} | joue {cards} et choisit {suit} |
| `didPassCards` | passes {cards} | passe {cards} |
| `didPass` | passes | passe |
| `didCrib` | lays {cards} in the crib | met {cards} dans le crib |
| `didGive` | gives {cards} | donne {cards} |
| `didDraw` | draws | pioche |
| `didTakeDiscard` | takes the discard | prend la défausse |
| `didDiscard` | discards {cards} | défausse {cards} |
| `didKnock` | knocks, discarding {cards} | frappe en défaussant {cards} |
| `didOrder` | orders it up | fait ramasser la carte |
| `didCall` | calls {suit} | annonce {suit} comme atout |
| `didBid` | bids {n} | annonce {n} |
| `didBidNil` | bids nil | annonce nil |
| `didAsk` | asks {player} for {rank} | demande des {rank} à {player} |
| `didTurn` | turns the cards over | retourne les cartes |
| `hidPassCards` | passes cards: {n} | passe des cartes : {n} |
| `hidCrib` | lays cards in the crib: {n} | met des cartes dans le crib : {n} |
| `hidGive` | gives cards: {n} | donne des cartes : {n} |
| `recordHead` | {game} for {n}, seed {seed}: {players} | {game} à {n}, graine {seed} : {players} |
| `recordOver` | Over. Won by {players}. | Partie terminée. Victoire : {players}. |
| `recordGoing` | Not over. {player} to play. | Partie en cours. À {player} de jouer. |
| `listJoin` | ,  | ,  |
| `seatName` | Seat {n} | Place {n} |
| `cliUnknown` | unknown option {part} | option inconnue {part} |
| `cliNeeds` | {part} needs a value | {part} demande une valeur |
| `cliTryHelp` | Try `toranpu --help`. | Essayez `toranpu --help`. |
| `cliNoCommand` | “{part}” is not a command. The commands are games, deal, play and check | « {part} » n'est pas une commande. Les commandes sont games, deal, play et check |
| `cliNoGame` | no game is called “{part}”. `toranpu games` lists them | aucun jeu ne s'appelle « {part} ». `toranpu games` les énumère |
| `cliSeedBad` | --seed takes a whole number from 1 to 2147483647 | --seed demande un nombre entier de 1 à 2147483647 |
| `cliPlayersBad` | {game} is played by {fewest} to {most} | {game} se joue de {fewest} à {most} joueurs |
| `cliSizeBad` | {game} is played to one of: {sizes} | {game} se joue selon l'une de ces durées : {sizes} |
| `cliHandsBad` | there are 52 cards: {hands} hands of {each} cannot be dealt | il y a 52 cartes : impossible de distribuer (mains : {hands}, cartes par main : {each}) |
| `cliLangBad` | --lang takes en, ja or fr | --lang accepte en, ja ou fr |
| `cliBoth` | use --json or --csv, not both | --json et --csv, c'est l'un ou l'autre |
| `cliFresh` | seed {seed} (pass --seed {seed} to repeat this) | graine {seed} (ajoutez --seed {seed} pour refaire la même chose) |
| `cliGameLine` | {name} ({players} players; {sizes}): {says} | {name} ({players} joueurs; {sizes}) : {says} |
| `cliHand` | {name}: {cards} | {name} : {cards} |
| `cliRest` | Left: {cards} | Restantes : {cards} |
| `cliTurned` | Turned up: {cards} | Face visible : {cards} |
| `cliNoSave` | there is no saved game to check: name a file, or pipe one in with --stdin | aucune partie sauvegardée à vérifier : indiquez un fichier, ou fournissez-en une avec --stdin |
| `cliNotSaved` | that is not a valid saved game: it cannot be replayed under the rules | ce n'est pas une partie sauvegardée valide : elle ne peut pas être rejouée selon les règles |
| `cliSavedOver` | {game} for {n}, seed {seed}, {moves} moves. Over: won by {players}. | {game} à {n}, graine {seed}. Coups : {moves}. Terminée. Victoire : {players}. |
| `cliSavedGoing` | {game} for {n}, seed {seed}, {moves} moves. Not over: {player} to play. | {game} à {n}, graine {seed}. Coups : {moves}. En cours : à {player} de jouer. |
| `cliPlayed` | {game} for {n}, seed {seed}: {moves} moves. Won by {players}. | {game} à {n}, graine {seed}. Coups : {moves}. Victoire : {players}. |
| `cliScores` | Scores: {scores} | Pointages : {scores} |
| `pagePitch` | A deck of playing cards and twelve card games, each with a computer player. Pick a game and play a hand. | Un paquet de cartes et douze jeux de cartes à jouer contre l'ordinateur. Choisissez un jeu et jouez une donne. |
| `pageName` | Toranpu is the everyday Japanese word for a deck of playing cards. | « Toranpu » est le mot japonais courant pour désigner un jeu de cartes. |
| `pageNameLink` | About the name | À propos du nom (en anglais) |
| `pageFoot` | Every deal comes from its seed, so you can share a seed. Nothing leaves this device. | Chaque donne vient de sa graine : une graine se partage. Rien ne quitte cet appareil. |
| `pageChoose` | Choose a game | Choisissez un jeu |
| `pagePlayers` | Players | Joueurs |
| `pageSeed` | Seed | Graine |
| `pageDeal` | Deal | Distribuer |
| `pageYourHand` | Your hand | Votre main |
| `pageYou` | You | Vous |
| `pageComputer` | computer | ordinateur |
| `pageCards` | cards: {n} | cartes : {n} |
| `pageScore` | score {n} | pointage {n} |
| `pageBid` | bid {n} | annonce {n} |
| `pageTricks` | tricks: {n} | levées : {n} |
| `pageBooks` | books: {n} | séries : {n} |
| `pageTrick` | Trick | Levée |
| `pageLastTrick` | Last trick, taken by {player} | Dernière levée, remportée par {player} |
| `pageToBeat` | To beat ({player}) | À battre ({player}) |
| `pageCount` | Count {n} | Compte {n} |
| `pageDiscard` | Discard | Défausse |
| `pageSuitToFollow` | Suit to follow | Couleur à suivre |
| `pageTurnedUp` | Turned up | Carte retournée |
| `pageTrump` | Trumps | Atout |
| `pageStarter` | Starter | Carte de départ |
| `pageStock` | Stock: {n} | Pioche : {n} |
| `pageWarTurn` | Turn | Tour |
| `pageWarTook` | {player} takes {n} cards | {player} prend {n} cartes |
| `pageWarWars` |  · war ×{n} |  · bataille ×{n} |
| `pageWarDraw` | Neither could finish the war: a draw | Aucun des deux n'a pu finir la bataille : partie nulle |
| `pageThinking` | {player} is thinking… | {player} réfléchit… |
| `pageYourTurn` | Your turn. | À vous de jouer. |
| `pageYourTurnPick` | Your turn: pick a card, then choose what to do. | À vous de jouer : choisissez une carte, puis ce que vous voulez faire. |
| `pageYourTurnPass` | Your turn: pick {n} cards to pass. | À vous de jouer : choisissez {n} cartes à passer. |
| `pageYourTurnCrib` | Your turn: pick two cards for the crib. | À vous de jouer : choisissez deux cartes pour le crib. |
| `pageYourTurnGive` | Your turn: pick cards to give: {n}. | À vous de jouer : choisissez les cartes à donner (nombre : {n}). |
| `pageOver` | Game over. Won by {players}. | Partie terminée. Victoire : {players}. |
| `pageLog` | What happened | Ce qui s'est passé |
| `pageLogStart` | {game} for {n}, seed {seed}. | {game} à {n}, graine {seed}. |
| `pageRules` | The rules | Les règles (en anglais) |
| `pageDeck` | The deck on its own | Le jeu de cartes seul |
| `pageDeckNote` | Fifty-two cards, shuffled from the seed and dealt one at a time round the table. The same seed always gives this order. | Cinquante-deux cartes, mélangées à partir de la graine et distribuées une à une autour de la table. La même graine donne toujours cet ordre. |
| `pageShuffle` | Shuffle | Mélanger |
| `pageHands` | Hands | Mains |
| `pageEach` | Cards each | Cartes par main |
| `pageSeatAfter` | Each seat after | Chaque place après |
| `pageMs` | {n} ms | {n} ms |
| `pageDeckCode` | The whole deck as one line, a letter a card | Tout le jeu en une ligne, une lettre par carte |
| `pageLeft` | Left over: {n} | Restantes : {n} |
| `pageKeep` | Keep this game, and read one back | Conserver cette partie, et en charger une |
| `pageKeepNote` | A saved game contains only the setup, the seed and the moves. Loading it replays every move under the rules, so a save with an illegal move is rejected. | Une partie sauvegardée ne contient que sa configuration, sa graine et ses coups. Au chargement, chaque coup est rejoué selon les règles, donc une sauvegarde comportant un coup interdit est refusée. |
| `pageAsCode` | Code | Code |
| `pageAsJson` | JSON | JSON |
| `pageAsText` | Text | Texte |
| `pageAsCsv` | CSV | CSV |
| `pageCopy` | Copy | Copier |
| `pageCopied` | Copied | Copié |
| `pageCopyFailed` | Select it and copy | Sélectionnez-le et copiez-le |
| `pagePaste` | Read a game back | Charger une partie |
| `pagePasteHint` | Paste a game's code or its JSON | Collez le code ou le JSON d'une partie |
| `pageRead` | Read | Charger |
| `pageReadBad` | That is not a valid saved game: it cannot be replayed under the rules. | Ce n'est pas une partie sauvegardée valide : elle ne peut pas être rejouée selon les règles. |
| `pageApi` | API | API (en anglais) |
| `pageApiIntro` | Every export of every entry point, with its signature and doc comment. Generated from the source when the site is built. | Chaque export de chaque point d'entrée, avec sa signature et son commentaire de documentation. Généré à partir du code source lors de la génération du site. |
| `pageBack` | Back to the table | Retour à la table |
| `pageDeckSeed` | Deck seed | Graine du jeu |
| `pageToPlay` | {player} to play. | À {player} de jouer. |
| `pageSound` | Sound | Son |
| `pageSounds` | Card sounds | Sons de cartes |
| `pageSoundsNote` | Recordings of real cards, played only when you turn them on. Tap a sound to hear it. The Sound button next to Deal plays them at the table during the game. | Des enregistrements de vraies cartes, joués seulement quand vous les activez. Touchez un son pour l'entendre. Le bouton Son, près de Distribuer, les joue à la table pendant la partie. |
| `pageSoundShuffle` | Shuffle | Mélanger |
| `pageSoundDeal` | Deal | Distribuer |
| `pageSoundFlip` | Turn over | Retourner |
| `pageSoundPlay` | Play a card | Jouer une carte |
| `pageSoundGather` | Gather | Rassembler |
| `pageSoundFan` | Fan | Éventail |
| `pageBacks` | Card backs | Dos de cartes |
| `pageBacksNote` | Three backs drawn for Toranpu, for any card game: a classic red, a classic blue and ink with dots. Give one your own colour or a word in its middle. | Trois dos dessinés pour Toranpu, pour n'importe quel jeu de cartes : un rouge classique, un bleu classique et de l'encre à pois. Donnez à l'un votre propre couleur ou un mot en son centre. |
| `pageBackClassicRed` | Classic red | Rouge classique |
| `pageBackClassicBlue` | Classic blue | Bleu classique |
| `pageBackInkDots` | Ink with dots | Encre à pois |
| `pageBackColour` | Colour | Couleur |
| `pageBackOwnColour` | Its own colour | Sa propre couleur |
| `pageBackMark` | Words in the middle | Mots au centre |
| `cardRedJoker` | red joker | joker rouge |
| `cardBlackJoker` | black joker | joker noir |
| `cardRulesHearts` | rules card, Hearts | carte de règles, Cœurs |
| `cardRulesSpades` | rules card, Spades | carte de règles, Spades |
| `cardBlank` | blank card | carte vierge |
| `rulesHeartsTitle` | HEARTS | CŒURS |
| `rulesHearts` | Pass three cards, then play<br>Follow suit if you can<br>Each heart: 1 point<br>Queen of spades: 13<br>Fewest points wins | Passez 3 cartes, puis jouez<br>Suivez la couleur si possible<br>Chaque cœur : 1 point<br>Dame de pique : 13<br>Le moins de points gagne |
| `rulesSpadesTitle` | SPADES | SPADES |
| `rulesSpades` | Bid the tricks you will take<br>Follow suit if you can<br>Spades are always trumps<br>Make your bid: 10 a trick<br>Fall short: lose your bid | Annoncez vos levées<br>Suivez la couleur si possible<br>Le pique est toujours atout<br>Annonce réussie : 10 par levée<br>Annonce ratée : vous la perdez |
| `pageBranding` | Your own branding | Votre propre image de marque |
| `pageBrandingNote` | Your own card backs, your own faces for the standard cards, and cards that no deck has, all drawn and turned over by Toranpu. The examples were made for this demo: a territory game in which each card shows a place with a soldier, a horse or a cannon. All the artwork was drawn for this demo. | Vos propres dos de cartes, vos propres faces pour les cartes standard et des cartes qu'aucun jeu ne contient, le tout dessiné et retourné par Toranpu. Les exemples ont été créés pour cette démo : un jeu de territoires, où chaque carte montre un lieu avec un soldat, un cheval ou un canon. Toutes les illustrations ont été dessinées pour cette démo. |
| `pageBrandingTurn` | Turn them over | Les retourner |
| `pageBrandingTerritories` | Cards no deck has, from a design the page registered | Des cartes qu'aucun jeu ne contient, issues d'un modèle enregistré par la page |
| `pageBrandingKings` | Faces for the standard cards: only the kings use custom art; the rest are plain | Faces des cartes standard : seuls les rois ont une illustration personnalisée; les autres cartes sont en version simple |
| `pageBrandingBacks` | Backs: colours and a logo, art of your own, a picture, or the page's colours and words | Dos : des couleurs et un logo, votre propre illustration, une image, ou les couleurs et les mots de la page |
| `pageBrandingSlot` | A face and a back put into the card, and a face drawn by a function | Une face et un dos placés dans la carte, et une face dessinée par une fonction |
| `pageDesigns` | Card designs | Modèles de cartes |
| `pageDesignsNote` | Plain is drawn for Toranpu and is the default. Four colour makes diamonds blue and clubs green. The English pattern is the traditional deck, its kings, queens and jacks drawn by Dmitry Fomin and given to the public domain. Realistic is Byron Knoll's public-domain deck, with Fomin's kings, queens and jacks. | Simple est dessiné pour Toranpu et c'est le choix par défaut. Quatre couleurs rend les carreaux bleus et les trèfles verts. Le modèle anglais est le jeu traditionnel, ses rois, dames et valets dessinés par Dmitry Fomin et versés dans le domaine public. Réaliste est le jeu de Byron Knoll, du domaine public, avec les rois, dames et valets de Fomin. |
| `pageDesignPlain` | Plain | Simple |
| `pageDesignFourColour` | Four colour | Quatre couleurs |
| `pageDesignEnglish` | English pattern | Modèle anglais |
| `pageDesignRealistic` | Realistic | Réaliste |
| `cardFaceDown` | a card, face down | une carte, face cachée |
| `cardMarked` | {card}, marked | {card}, avec une marque |
| `pageOneCard` | One card on any page | Une carte sur n'importe quelle page |
| `pageOneCardNote` | A single card element, with the design and back you chose. Tap it to turn it over. You can also show a card as an image, from its URL on this site or a data URL. | Une carte sous forme d'élément, dans le modèle et le dos choisis plus haut : touchez-la pour la retourner. Ou sous forme d'image, par son adresse sur ce site ou en URL de données. |
| `pageCardPick` | Card | Carte |
| `pageAsElement` | As an element | En élément |
| `pageAsPicture` | As a picture | En image |
| `handLabel` | Hand: {cards} | Main : {cards} |
| `handFaceDown` | a hand face down, cards: {n} | une main face cachée, cartes : {n} |
| `handScrunched` | a hand of cards, squared up face down | une main de cartes, alignées en pile, face cachée |
| `handSquared` | a hand of cards, squared up, {card} on top | une main de cartes, alignées en pile, {card} sur le dessus |
| `pageHide` | Hand controls | Commandes de la main |
| `pageHideNote` | Everything you can do with a hand on the page. Turn it face down, all at once or one card at a time, or turn over selected cards. Gather it into a bundle that hides the number of cards, or part it to pull one card out. Sort, group or shuffle it, remove or replace a card, and mark a card so you can follow it while it is face down. | Tout ce que vous pouvez faire avec une main de cartes sur la page. Retournez-la face cachée, d'un coup ou une carte après l'autre, ou retournez des cartes choisies. Rassemblez-la en un paquet qui ne dit jamais combien de cartes il contient, ou séparez-la à une carte pour la faire ressortir. Triez-la, regroupez-la, mélangez-la, jetez une carte ou remplacez-en une, et marquez une carte pour la suivre pendant qu'elle est face cachée. |
| `pageHideAll` | Face down | Face cachée |
| `pageHideOneByOne` | One by one | Une par une |
| `pageShowHand` | Face up | Face visible |
| `pageScrunch` | Scrunch | Serrer |
| `pageSpread` | Spread out | Étaler |
| `pageMix` | Mix up | Mélanger |
| `pageToss` | Toss a card | Jeter une carte |
| `pageReplace` | Replace a card | Remplacer une carte |
| `pageLands` | New card goes | La nouvelle carte va |
| `pageAtEnd` | at the end | à la fin |
| `pageAtFront` | at the front | au début |
| `pageSort` | Sort | Trier |
| `pageGroup` | Group by suit | Regrouper par couleur |
| `pageUnsort` | As dealt | Comme distribué |
| `pageNewHand` | Another hand | Une autre main |
| `pageRowTurn` | Turn | Retourner |
| `pageRowGather` | Gather | Rassembler |
| `pageRowOrder` | Order | Ordre |
| `pageRowChange` | Change | Changer |
| `pageRowMark` | Mark and spin | Marquer et faire pivoter |
| `pageWhichCard` | Card | Carte |
| `pageToggle` | Turn it over | La retourner |
| `pageToggleAll` | Turn every card over | Retourner chaque carte |
| `pagePart` | Part at it | Séparer ici |
| `pageUnpart` | Close up | Refermer |
| `pageGroupFace` | Number and face cards | Cartes numérotées et figures |
| `pageMark` | Mark it | La marquer |
| `pageUnmark` | Clear marks | Effacer les marques |
| `pageSpin` | Spin it | La faire pivoter |
| `pageSpinAll` | Spin them all | Tout faire pivoter |
| `pageClockwise` | clockwise | sens horaire |
| `pageAnticlockwise` | anticlockwise | sens antihoraire |
| `pageReveal` | A closed hand that opens with a tap | Une main fermée qui s'ouvre d'un toucher |
| `pageRevealNote` | The hand starts closed, showing the top card, with the others mostly hidden. Tap it to open it into a fan, and tap again to close it. | Au départ, la main est fermée : la carte du dessus est visible et les autres sont en grande partie cachées. Touchez-la pour l'ouvrir en éventail, puis encore pour la refermer. |
| `pageClosed` | How closed | Degré de fermeture |
| `pileFaceDown` | a pile face down, cards: {n} | une pile face cachée, cartes : {n} |
| `pileFaceUp` | a pile, {card} on top, cards: {n} | une pile, {card} sur le dessus, cartes : {n} |
| `pileEmpty` | an empty pile | une pile vide |
| `pagePiles` | Messy piles | Piles en désordre |
| `pagePilesNote` | A stock and a discard pile. The cards under the top card show as a stack, from neat to very messy. The seed keeps the layout the same, so when you draw a card, only the top changes. | Une pioche et une défausse, les cartes sous celle du dessus formant une pile, de bien rangée à très désordonnée. La graine conserve la disposition : quand vous piochez une carte, seul le dessus change. |
| `pageMessiness` | Messiness | Désordre |
| `pageTablePanel` | A whole table on your page | Une table complète sur votre page |
| `pageTablePanelNote` | Any of the games, ready to play, in one tag: the seats, your hand, your legal moves, the stock and discard piles, and computers in the other seats. The table colour is the one chosen in the Menu, and the cards and messiness follow your choices on this page. | N'importe quel jeu, prêt à jouer, dans une seule balise : les places, votre main, les coups possibles, la pioche et la défausse, et des ordinateurs aux autres places. Son tapis prend la couleur choisie dans le menu, et ses cartes et son désordre suivent les choix de cette page. |
| `pageTableGame` | Game | Jeu |
| `pagePileSeed` | Pile seed | Graine de la pile |
| `pageDrawCard` | Draw a card | Piocher une carte |
| `pageStockPile` | Stock | Pioche |
| `embedTurn` | Turn over | Retourner |
| `embedBad` | Those are not cards. Write them as AS KH 10D (and JOKER, RULES or BLANK), or in the deck's one-letter codes. A hand holds at most four jokers, two rules cards and two blanks. | Ce ne sont pas des cartes. Écrivez-les comme AS KH 10D (et JOKER, RULES ou BLANK), ou avec les codes à une lettre du jeu. Une main contient au plus quatre jokers, deux cartes de règles et deux cartes vierges. |
| `pageEmbed` | Embed a hand | Intégrer une main |
| `pageEmbedNote` | Put a hand of cards on any web page: enter the card ids, choose a size and copy one of the two snippets. The iframe needs no script on your page; the tag needs one script line. | N'importe quelle main de cartes sur n'importe quelle page Web : écrivez-la avec les codes de cartes, choisissez une taille et copiez l'un des deux extraits de code. L'iframe n'exige aucun script sur votre page; la balise exige une ligne de script. |
| `pageEmbedCards` | Cards | Cartes |
| `pageEmbedSize` | Size | Taille |
| `pageSizeSmall` | Small | Petite |
| `pageSizeMedium` | Medium | Moyenne |
| `pageSizeLarge` | Large | Grande |
| `pageAsFrame` | As an iframe | En iframe |
| `pageAsTag` | As one tag | En une balise |
| `klondike` | Klondike | Klondike |
| `freecell` | FreeCell | FreeCell |
| `spider` | Spider | Spider |

## Game tags

| Tag | English name and search words | French name and search words |
| --- | --- | --- |
| `trick-taking` | Trick taking, trick-taking games | Jeux de plis, jeu de levées |
| `shedding` | Shedding, hand shedding, shedding games | Se défausser, jeux de défausse |
| `matching` | Matching, matching cards | Cartes assorties, assortir les cartes |
| `fishing` | Fishing, fishing games | Pêche aux cartes, jeux de pêche |
| `rummy` | Rummy, rummy games, melds | Rami, jeux de rami |
| `capture` | Card capture, capture games | Prise de cartes, capturer des cartes |
| `comparing-ranks` | Comparing ranks, rank comparison, higher card | Comparer les rangs, carte la plus forte |
| `solitaire` | Solitaire, solitaires, patience, single-player card games | Solitaire, réussite, jeu de cartes en solo |
| `open-tableau` | Open tableau, face-up tableau | Tableau visible, cartes visibles |
| `sequence-building` | Sequence building, building sequences | Suites de cartes, former des suites |
| `foundation-building` | Foundation building, build foundations | Construire les fondations, piles de fondation |
| `partnership` | Partnership, partnership games, team play | Jeu en équipe, jeux en équipe |
| `scoring` | Scoring, point scoring | Jeux à points, compter les points |

## The command line's help

`cliUsage`, in English:

```
Usage: toranpu <command> [options]

A deck of playing cards and twelve card games, dealt from a seed.

  toranpu games                     twelve games; add words to search by kind
  toranpu deal --seed 42            four hands of thirteen from a seeded shuffle
  toranpu deal -n 2 -e 5 -s 42      two hands of five, and what is left
  toranpu deal hearts --seed 42     a game's own first deal, seat by seat
  toranpu play euchre --seed 42     computers play a whole game; who won
  toranpu play hearts -s 42 --text  the same, with every move in words
  toranpu check saved.json          is this a saved game? (or --stdin)

Options:
  -s, --seed <n>       a whole number from 1; the same seed deals the same cards
  -p, --players <n>    number of players (default: the game's usual number)
      --size <n>       length of the game, in the game's own unit (see games)
  -n, --hands <n>      deal: number of hands (default: 4)
  -e, --each <n>       deal: cards per hand (default: the whole deck)
      --text           play: print every move in words
  -j, --json           print JSON (format 1)
      --csv            print CSV
      --stdin          check: read the saved game from standard input
      --lang <code>    en, ja or fr (default: your system's)
      --no-color       no colour (NO_COLOR is honoured too)
  -h, --help           this help
  -v, --version        the version

Without --seed, a random seed is chosen and printed on standard error, so you
can repeat the run. Exit codes: 0 success, 1 the request failed (for example,
an invalid saved game), 2 the command line was wrong.
```

and in French:

```
Utilisation : toranpu <commande> [options]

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
```
