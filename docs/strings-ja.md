# Toranpu's words, in English and Japanese

Made from `src/strings.data.ts` by `pnpm docs:make`; a test fails if the two differ, so this list is never out of date.

**The Japanese has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please
open a *Fix a translation* issue with the string's name. `{n}` and the other braces are filled in when shown.

Names that begin `game` and `says` are the games; `suit`, `rank` and `cardName` are the cards; `offer`, `did` and
`hid` are a move in words (on a button, in a record, and as the rest of the table saw it); `record` is a record of
a game; `cli` is the command line; `page` is the demo.

| Name | English | Japanese |
| --- | --- | --- |
| `gameHearts` | Hearts | ハーツ |
| `gameSpades` | Spades | スペード |
| `gameEuchre` | Euchre | ユーカー |
| `gameCribbage` | Cribbage | クリベッジ |
| `gameOhHell` | Oh Hell | オー・ヘル |
| `gameCrazyEights` | Crazy Eights | クレイジーエイト |
| `gameGoFish` | Go Fish | ゴーフィッシュ |
| `gameBigTwo` | Big Two | ビッグツー |
| `gamePresident` | President | 大富豪 |
| `gameGinRummy` | Gin Rummy | ジン・ラミー |
| `gameWar` | War | 戦争 |
| `gameStackUp` | Stack Up | 積み上げ |
| `offerStackUpPlay` | Play {card} from {from} on pile {pile} | {from}の{card}を山{pile}に出す |
| `offerStackUpPut` | Put {card} on your discard pile {pile} | {card}を捨て札{pile}に置く |
| `didStackUpPlay` | plays {card} from {from} on pile {pile} | {from}の{card}を山{pile}に出しました |
| `didStackUpPut` | puts {card} on discard pile {pile} | {card}を捨て札{pile}に置きました |
| `stackUpFromHand` | your hand | 手札 |
| `stackUpFromStock` | your stock | ストック |
| `stackUpFromDiscard` | discard pile {n} | 捨て札{n} |
| `pageStackUpPile` | Pile {n} | 山{n} |
| `pageStackUpDiscards` | Your discards | あなたの捨て札 |
| `pageStackUpStock` | stock: {n} | ストック {n}枚 |
| `pageStackUpDraw` | To draw: {n} | 山札 {n}枚 |
| `cardStackUpWild` | Wild | ワイルド |
| `saysHearts` | Avoid hearts and the queen of spades. Pass three cards, follow suit, lowest score wins. | ハートとスペードのクイーンを取らないようにします。3枚を渡し、マストフォローで進め、点の少ない人が勝ちです。 |
| `saysSpades` | Partners across the table bid tricks together. Spades are always trumps. | 向かい合ったパートナーと組んで、取るトリック数をビッドします。切り札はいつもスペードです。 |
| `saysEuchre` | Five cards each, four players in partnerships. The two jacks of the trump colour are the highest cards. | 手札は5枚。4人が2組に分かれ、切り札と同じ色のジャック2枚がいちばん強い札になります。 |
| `saysCribbage` | Put two cards in the crib, peg up to thirty-one, then count fifteens, pairs and runs. | 2枚をクリブに置き、31まで数えながら出し合い、そのあと15・ペア・ランを数えます。 |
| `saysOhHell` | Bid exactly how many tricks you will take. The hands grow from one card to seven, and the dealer's bid may not make the total equal the number of tricks. | 取るトリック数をぴったり当てます。手札は1枚から7枚まで増え、ディーラーはビッドの合計をトリック数に合わせられません。 |
| `saysCrazyEights` | Match the suit or the rank. Eights are wild and name the next suit. | 同じスートか同じ数字の札を出します。8はいつでも出せて、次のスートを指定できます。 |
| `saysGoFish` | Ask a player for a rank. Collect books of four. Go fish when they have none. | 相手に数字を聞いて札をもらい、同じ数字4枚のブックを集めます。相手が持っていなければ山から1枚引きます。 |
| `saysBigTwo` | Beat the cards on the table with singles, pairs, triples or five-card hands. Twos are high. | 場の札より強い札を、1枚・ペア・スリーカード・5枚の役で出します。いちばん強いのは2です。 |
| `saysPresident` | Play all your cards first to become President. The last player out gives up their best cards. | 最初に手札をなくした人が大富豪です。最後になった人は、いちばん強い札を渡します。 |
| `saysGinRummy` | Draw and discard to make sets and runs, then knock when your deadwood is low. | 引いて捨てながらセットとランを作り、デッドウッドが少なくなったらノックします。 |
| `saysWar` | Both players turn their top card, and the higher card takes both. A tie means war: three cards face down, one up. Win every card, or have the most when the turns run out. | 同時に上の札をめくり、大きいほうが2枚とも取ります。同じ数なら「戦争」で、3枚を伏せて4枚目をめくります。全部の札を取るか、ターン数が尽きたとき枚数が多い人の勝ちです。 |
| `saysStackUp` | Lay cards 1 to 12 in order on four shared piles, from your hand, your stock and your discards. Play your whole stock pile first to win. | 手札、ストック、捨て札を使って、共通の4つの山に1から12まで順に札を積みます。自分のストックの山を最初に出しきった人の勝ちです。 |
| `suitS` | spades | スペード |
| `suitH` | hearts | ハート |
| `suitD` | diamonds | ダイヤ |
| `suitC` | clubs | クラブ |
| `rank1` | ace | エース |
| `rank11` | jack | ジャック |
| `rank12` | queen | クイーン |
| `rank13` | king | キング |
| `cardName` | {rank} of {suit} | {suit}の{rank} |
| `offerPlay` | Play {cards} | {cards}を出す |
| `offerPlaySuit` | Play {cards}, calling {suit} | {cards}を出して{suit}を指定する |
| `offerPassCards` | Pass {cards} | {cards}を渡す |
| `offerPass` | Pass | パスする |
| `offerCrib` | Lay {cards} in the crib | {cards}をクリブに置く |
| `offerGive` | Give {cards} | {cards}を渡す |
| `offerDraw` | Draw | 山札から引く |
| `offerTakeDiscard` | Take the discard | 捨て札を取る |
| `offerDiscard` | Discard {cards} | {cards}を捨てる |
| `offerKnock` | Knock, discarding {cards} | {cards}を捨ててノックする |
| `offerOrder` | Order it up | この札を切り札にする |
| `offerCall` | Call {suit} | {suit}を切り札にする |
| `offerBid` | Bid {n} | {n}とビッドする |
| `offerBidNil` | Bid nil | ニルをビッドする |
| `offerAsk` | Ask {player} for {rank} | {player}に{rank}を聞く |
| `offerTurn` | Turn the cards over | 札をめくる |
| `didPlay` | plays {cards} | {cards}を出しました |
| `didPlaySuit` | plays {cards}, calling {suit} | {cards}を出して{suit}を指定しました |
| `didPassCards` | passes {cards} | {cards}を渡しました |
| `didPass` | passes | パスしました |
| `didCrib` | lays {cards} in the crib | {cards}をクリブに置きました |
| `didGive` | gives {cards} | {cards}を渡しました |
| `didDraw` | draws | 山札から引きました |
| `didTakeDiscard` | takes the discard | 捨て札を取りました |
| `didDiscard` | discards {cards} | {cards}を捨てました |
| `didKnock` | knocks, discarding {cards} | {cards}を捨ててノックしました |
| `didOrder` | orders it up | 表の札を切り札にしました |
| `didCall` | calls {suit} | {suit}を切り札にしました |
| `didBid` | bids {n} | {n}とビッドしました |
| `didBidNil` | bids nil | ニルをビッドしました |
| `didAsk` | asks {player} for {rank} | {player}に{rank}を聞きました |
| `didTurn` | turns the cards over | 札をめくりました |
| `hidPassCards` | passes cards: {n} | カードを{n}枚渡しました |
| `hidCrib` | lays cards in the crib: {n} | クリブにカードを{n}枚置きました |
| `hidGive` | gives cards: {n} | カードを{n}枚渡しました |
| `recordHead` | {game} for {n}, seed {seed}: {players} | {game}（{n}人）、シード {seed}: {players} |
| `recordOver` | Over. Won by {players}. | 終了。勝者: {players} |
| `recordGoing` | Not over. {player} to play. | 進行中。次は{player}の番です。 |
| `listJoin` | ,  | 、 |
| `seatName` | Seat {n} | 席{n} |
| `cliUnknown` | unknown option {part} | 不明なオプションです: {part} |
| `cliNeeds` | {part} needs a value | {part} には値が必要です |
| `cliTryHelp` | Try `toranpu --help`. | `toranpu --help` をご覧ください。 |
| `cliNoCommand` | “{part}” is not a command. The commands are games, deal, play and check | 「{part}」というコマンドはありません。games、deal、play、check があります |
| `cliNoGame` | no game is called “{part}”. `toranpu games` lists them | 「{part}」というゲームはありません。`toranpu games` で一覧を表示します |
| `cliSeedBad` | --seed takes a whole number from 1 to 2147483647 | --seed は1〜2147483647の整数です |
| `cliPlayersBad` | {game} is played by {fewest} to {most} | {game}は{fewest}〜{most}人で遊びます |
| `cliSizeBad` | {game} is played to one of: {sizes} | {game}の長さは次のどれかです: {sizes} |
| `cliHandsBad` | there are 52 cards: {hands} hands of {each} cannot be dealt | 札は52枚です。{each}枚ずつ{hands}人には配れません |
| `cliLangBad` | --lang takes en, ja or fr | --lang は en、ja、fr のどれかです |
| `cliBoth` | use --json or --csv, not both | --json と --csv は同時に使えません |
| `cliFresh` | seed {seed} (pass --seed {seed} to repeat this) | シード {seed}（--seed {seed} で同じ結果を再現できます） |
| `cliGameLine` | {name} ({players} players; {sizes}): {says} | {name}（{players}人、{sizes}）: {says} |
| `cliHand` | {name}: {cards} | {name}: {cards} |
| `cliRest` | Left: {cards} | 残り: {cards} |
| `cliTurned` | Turned up: {cards} | 表にした札: {cards} |
| `cliNoSave` | there is no saved game to check: name a file, or pipe one in with --stdin | 確かめる保存データがありません。ファイル名を指定するか、--stdin で渡してください |
| `cliNotSaved` | that is not a valid saved game: it cannot be replayed under the rules | 正しい保存データではありません。ルールどおりに再現できません |
| `cliSavedOver` | {game} for {n}, seed {seed}, {moves} moves. Over: won by {players}. | {game}（{n}人）、シード {seed}、{moves}手。終了: 勝者は{players} |
| `cliSavedGoing` | {game} for {n}, seed {seed}, {moves} moves. Not over: {player} to play. | {game}（{n}人）、シード {seed}、{moves}手。進行中: 次は{player}の番です |
| `cliPlayed` | {game} for {n}, seed {seed}: {moves} moves. Won by {players}. | {game}（{n}人）、シード {seed}: {moves}手。勝者は{players} |
| `cliScores` | Scores: {scores} | 得点: {scores} |
| `pagePitch` | A deck of playing cards and twelve card games, each with a computer player. Pick a game and play a hand. | トランプ1組と、コンピューターと遊べる12種類のカードゲームです。ゲームを選んで、1回遊んでみてください。 |
| `pageName` | Toranpu is the everyday Japanese word for a deck of playing cards. | 「トランプ」は、プレイングカードを指すふだんの日本語です。 |
| `pageNameLink` | About the name | 名前について |
| `pageFoot` | Every deal comes from its seed, so you can share a seed. Nothing leaves this device. | 配り方はすべてシードで決まるので、シードを伝えれば同じ配り方になります。データはこの端末の外に出ません。 |
| `pageChoose` | Choose a game | ゲームを選ぶ |
| `pagePlayers` | Players | 人数 |
| `pageSeed` | Seed | シード |
| `pageDeal` | Deal | 配る |
| `pageYourHand` | Your hand | あなたの手札 |
| `pageYou` | You | あなた |
| `pageComputer` | computer | コンピューター |
| `pageCards` | cards: {n} | {n}枚 |
| `pageScore` | score {n} | {n}点 |
| `pageBid` | bid {n} | ビッド {n} |
| `pageTricks` | tricks: {n} | {n}トリック |
| `pageBooks` | books: {n} | ブック {n} |
| `pageTrick` | Trick | トリック |
| `pageLastTrick` | Last trick, taken by {player} | 前のトリック（{player}が取りました） |
| `pageToBeat` | To beat ({player}) | 場の札（{player}） |
| `pageCount` | Count {n} | カウント {n} |
| `pageDiscard` | Discard | 捨て札 |
| `pageSuitToFollow` | Suit to follow | 出せるスート |
| `pageTurnedUp` | Turned up | 表にした札 |
| `pageTrump` | Trumps | 切り札 |
| `pageStarter` | Starter | スターター |
| `pageStock` | Stock: {n} | 山札 {n}枚 |
| `pageWarTurn` | Turn | ターン |
| `pageWarTook` | {player} takes {n} cards | {player}が{n}枚を取りました |
| `pageWarWars` |  · war ×{n} | （戦争{n}回） |
| `pageWarDraw` | Neither could finish the war: a draw | どちらも戦争を続けられず、引き分け |
| `pageThinking` | {player} is thinking… | {player}が考えています… |
| `pageYourTurn` | Your turn. | あなたの番です。 |
| `pageYourTurnPick` | Your turn: pick a card, then choose what to do. | あなたの番です。札を選んでから、することを選んでください。 |
| `pageYourTurnPass` | Your turn: pick {n} cards to pass. | あなたの番です。渡す札を{n}枚選んでください。 |
| `pageYourTurnCrib` | Your turn: pick two cards for the crib. | あなたの番です。クリブに置く札を2枚選んでください。 |
| `pageYourTurnGive` | Your turn: pick cards to give: {n}. | あなたの番です。渡す札を{n}枚選んでください。 |
| `pageOver` | Game over. Won by {players}. | ゲーム終了。勝者: {players} |
| `pageLog` | What happened | これまでの流れ |
| `pageLogStart` | {game} for {n}, seed {seed}. | {game}（{n}人）、シード {seed}。 |
| `pageRules` | The rules | ルール（英語） |
| `pageDeck` | The deck on its own | トランプだけを使う |
| `pageDeckNote` | Fifty-two cards, shuffled from the seed and dealt one at a time round the table. The same seed always gives this order. | 52枚をシードでシャッフルし、1枚ずつ順番に配ります。同じシードなら、いつも同じ順番になります。 |
| `pageShuffle` | Shuffle | シャッフル |
| `pageHands` | Hands | 人数 |
| `pageEach` | Cards each | 1人あたりの枚数 |
| `pageSeatAfter` | Each seat after | 席ごとの間隔 |
| `pageMs` | {n} ms | {n}ミリ秒 |
| `pageDeckCode` | The whole deck as one line, a letter a card | 52枚を1行で表したもの（1文字が1枚） |
| `pageLeft` | Left over: {n} | 残り {n}枚 |
| `pageKeep` | Keep this game, and read one back | このゲームを保存する、読み込む |
| `pageKeepNote` | A saved game contains only the setup, the seed and the moves. Loading it replays every move under the rules, so a save with an illegal move is rejected. | 保存データに入っているのは、卓の設定とシードと手の記録だけです。読み込むときはすべての手をルールどおりに進め直すので、ルール上できない手を含むデータは受け付けません。 |
| `pageAsCode` | Code | コード |
| `pageAsJson` | JSON | JSON |
| `pageAsText` | Text | テキスト |
| `pageAsCsv` | CSV | CSV |
| `pageCopy` | Copy | コピー |
| `pageCopied` | Copied | コピーしました |
| `pageCopyFailed` | Select it and copy | 選択してコピーしてください |
| `pagePaste` | Read a game back | ゲームを読み込む |
| `pagePasteHint` | Paste a game's code or its JSON | ゲームのコードか JSON を貼り付けます |
| `pageRead` | Read | 読み込む |
| `pageReadBad` | That is not a valid saved game: it cannot be replayed under the rules. | 正しい保存データではありません。ルールどおりに再現できません。 |
| `pageApi` | API | API（英語） |
| `pageApiIntro` | Every export of every entry point, with its signature and doc comment. Generated from the source when the site is built. | すべてのエントリーポイントのすべてのエクスポートを、シグネチャとドキュメントコメント付きで一覧にしています。サイトをビルドするときにソースから作ります。 |
| `pageBack` | Back to the table | 卓に戻る |
| `pageDeckSeed` | Deck seed | デッキのシード |
| `pageToPlay` | {player} to play. | {player}の番です。 |
| `pageSound` | Sound | 音 |
| `pageSounds` | Card sounds | カードの音 |
| `pageSoundsNote` | Recordings of real cards, played only when you turn them on. Tap a sound to hear it. The Sound button next to Deal plays them at the table during the game. | 本物のカードを録音した音です。鳴るのは自分でオンにしたときだけです。押すと聞けます。「配る」の横の「音」をオンにすると、ゲームの進行に合わせて卓で鳴ります。 |
| `pageSoundShuffle` | Shuffle | シャッフル |
| `pageSoundDeal` | Deal | 配る |
| `pageSoundFlip` | Turn over | めくる |
| `pageSoundPlay` | Play a card | 札を出す |
| `pageSoundGather` | Gather | 集める |
| `pageSoundFan` | Fan | 広げる |
| `pageBacks` | Card backs | カードの裏面 |
| `pageBacksNote` | Three backs drawn for Toranpu, for any card game: a classic red, a classic blue and ink with dots. Give one your own colour or a word in its middle. | どのカードゲームでも使える、Toranpu のために描いた3種類の裏面です。クラシックの赤、クラシックの青、墨に水玉。色を変えたり、中央に文字を入れたりできます。 |
| `pageBackClassicRed` | Classic red | クラシック・赤 |
| `pageBackClassicBlue` | Classic blue | クラシック・青 |
| `pageBackInkDots` | Ink with dots | 墨に水玉 |
| `pageBackColour` | Colour | 色 |
| `pageBackOwnColour` | Its own colour | 元の色 |
| `pageBackMark` | Words in the middle | 中央の文字 |
| `cardRedJoker` | red joker | 赤のジョーカー |
| `cardBlackJoker` | black joker | 黒のジョーカー |
| `cardRulesHearts` | rules card, Hearts | ルールカード（ハーツ） |
| `cardRulesSpades` | rules card, Spades | ルールカード（スペード） |
| `cardBlank` | blank card | 白紙のカード |
| `rulesHeartsTitle` | HEARTS | ハーツ |
| `rulesHearts` | Pass three cards, then play<br>Follow suit if you can<br>Each heart: 1 point<br>Queen of spades: 13<br>Fewest points wins | 3枚渡してから始める<br>同じスートを出す<br>ハート1枚：1点<br>スペードのQ：13点<br>点が少ない人の勝ち |
| `rulesSpadesTitle` | SPADES | スペード |
| `rulesSpades` | Bid the tricks you will take<br>Follow suit if you can<br>Spades are always trumps<br>Make your bid: 10 a trick<br>Fall short: lose your bid | 取るトリック数を宣言<br>同じスートを出す<br>スペードは常に切り札<br>宣言どおり：1トリック10点<br>足りなければ宣言分を失う |
| `pageBranding` | Your own branding | 独自のブランド |
| `pageBrandingNote` | Your own card backs, your own faces for the standard cards, and cards that no deck has, all drawn and turned over by Toranpu. The examples were made for this demo: a territory game in which each card shows a place with a soldier, a horse or a cannon. All the artwork was drawn for this demo. | サイト独自の裏面、標準のカードの表面、デッキにないカードを、すべて Toranpu が描いてめくります。ここにあるのはこのデモのための架空のカードで、兵士・馬・大砲のどれかが描かれた領地のカードです。絵はすべてこのデモ用に描いたものです。 |
| `pageBrandingTurn` | Turn them over | 裏返す |
| `pageBrandingTerritories` | Cards no deck has, from a design the page registered | デッキにないカード（ページで登録したデザイン） |
| `pageBrandingKings` | Faces for the standard cards: only the kings use custom art; the rest are plain | 標準のカードの表面: キングだけが独自で、ほかは標準のまま描かれます |
| `pageBrandingBacks` | Backs: colours and a logo, art of your own, a picture, or the page's colours and words | 裏面: 色とロゴ、自前の絵、画像、ページ指定の色と文字 |
| `pageBrandingSlot` | A face and a back put into the card, and a face drawn by a function | カードに差し込んだ表面と裏面、関数で描いた表面 |
| `pageDesigns` | Card designs | カードのデザイン |
| `pageDesignsNote` | Plain is drawn for Toranpu and is the default. Four colour makes diamonds blue and clubs green. The English pattern is the traditional deck, its kings, queens and jacks drawn by Dmitry Fomin and given to the public domain. Realistic is Byron Knoll's public-domain deck, with Fomin's kings, queens and jacks. | 「シンプル」は Toranpu のために描いた標準のデザインです。「4色」はダイヤを青、クラブを緑にします。「イングリッシュ・パターン」は伝統的なデッキで、キング・クイーン・ジャックは Dmitry Fomin が描き、パブリックドメインとして公開したものです。「リアル」は Byron Knoll がパブリックドメインとして公開したデッキで、キング・クイーン・ジャックは Fomin のものです。 |
| `pageDesignPlain` | Plain | シンプル |
| `pageDesignFourColour` | Four colour | 4色 |
| `pageDesignEnglish` | English pattern | イングリッシュ・パターン |
| `pageDesignRealistic` | Realistic | リアル |
| `cardFaceDown` | a card, face down | 伏せたカード |
| `cardMarked` | {card}, marked | {card}（印つき） |
| `pageOneCard` | One card on any page | どのページにもカードを1枚 |
| `pageOneCardNote` | A single card element, with the design and back you chose. Tap it to turn it over. You can also show a card as an image, from its URL on this site or a data URL. | 選んだデザインと裏面のカードを、要素として置けます。タップすると裏返ります。このサイト上のアドレスやデータ URL で、画像としても使えます。 |
| `pageCardPick` | Card | カード |
| `pageAsElement` | As an element | 要素として |
| `pageAsPicture` | As a picture | 画像として |
| `handLabel` | Hand: {cards} | 手札：{cards} |
| `handFaceDown` | a hand face down, cards: {n} | 伏せた手札（{n}枚） |
| `handScrunched` | a hand of cards, squared up face down | 伏せてまとめた手札 |
| `handSquared` | a hand of cards, squared up, {card} on top | まとめた手札（いちばん上は{card}） |
| `pageHide` | Hand controls | 手札の操作 |
| `pageHideNote` | Everything you can do with a hand on the page. Turn it face down, all at once or one card at a time, or turn over selected cards. Gather it into a bundle that hides the number of cards, or part it to pull one card out. Sort, group or shuffle it, remove or replace a card, and mark a card so you can follow it while it is face down. | 手札をその場で動かします。全部いっぺんに、または1枚ずつ伏せたり、選んだカードだけ裏返したりできます。枚数のわからない束にまとめたり、1枚を抜き出して見せたりもできます。並べ替え、グループ分け、混ぜる、捨てる、入れ替えるといった操作ができ、伏せたカードを追えるように印をつけることもできます。 |
| `pageHideAll` | Face down | 伏せる |
| `pageHideOneByOne` | One by one | 1枚ずつ伏せる |
| `pageShowHand` | Face up | 表にする |
| `pageScrunch` | Scrunch | まとめる |
| `pageSpread` | Spread out | 広げる |
| `pageMix` | Mix up | 混ぜる |
| `pageToss` | Toss a card | 1枚捨てる |
| `pageReplace` | Replace a card | 1枚入れ替える |
| `pageLands` | New card goes | 新しいカード |
| `pageAtEnd` | at the end | 最後に |
| `pageAtFront` | at the front | 先頭に |
| `pageSort` | Sort | 並べ替え |
| `pageGroup` | Group by suit | スートごと |
| `pageUnsort` | As dealt | 配られた順 |
| `pageNewHand` | Another hand | 別の手札 |
| `pageRowTurn` | Turn | 裏表 |
| `pageRowGather` | Gather | まとめる |
| `pageRowOrder` | Order | 並び |
| `pageRowChange` | Change | 入れ替え |
| `pageRowMark` | Mark and spin | 印と回転 |
| `pageWhichCard` | Card | カード |
| `pageToggle` | Turn it over | 裏返す |
| `pageToggleAll` | Turn every card over | 全部裏返す |
| `pagePart` | Part at it | 抜き出す |
| `pageUnpart` | Close up | 戻す |
| `pageGroupFace` | Number and face cards | 数札と絵札 |
| `pageMark` | Mark it | 印をつける |
| `pageUnmark` | Clear marks | 印を消す |
| `pageSpin` | Spin it | 回す |
| `pageSpinAll` | Spin them all | 全部回す |
| `pageClockwise` | clockwise | 右回り |
| `pageAnticlockwise` | anticlockwise | 左回り |
| `pageReveal` | A closed hand that opens with a tap | タップで開く手札 |
| `pageRevealNote` | The hand starts closed, showing the top card, with the others mostly hidden. Tap it to open it into a fan, and tap again to close it. | 手札はそろえて置かれ、いちばん上のカードだけが見え、ほかは一部が隠れています。タップすると扇形に開き、もう一度タップすると閉じます。 |
| `pageClosed` | How closed | 閉じ具合 |
| `pileFaceDown` | a pile face down, cards: {n} | 伏せた山（{n}枚） |
| `pileFaceUp` | a pile, {card} on top, cards: {n} | {n}枚の山、いちばん上は{card} |
| `pileEmpty` | an empty pile | 空の山 |
| `pagePiles` | Messy piles | 乱れた山 |
| `pagePilesNote` | A stock and a discard pile. The cards under the top card show as a stack, from neat to very messy. The seed keeps the layout the same, so when you draw a card, only the top changes. | 引くための山札と捨て札です。いちばん上の下にあるカードが重なって見え、きれいにそろった状態からひどく乱れた状態まで選べます。シードが同じなら山はいつも同じ見た目です。1枚引くと、変わるのはいちばん上だけです。 |
| `pageMessiness` | Messiness | 乱れ具合 |
| `pageTablePanel` | A whole table on your page | テーブルごとページに |
| `pageTablePanelNote` | Any of the games, ready to play, in one tag: the seats, your hand, your legal moves, the stock and discard piles, and computers in the other seats. The table colour is the one chosen in the Menu, and the cards and messiness follow your choices on this page. | どのゲームもタグ1つで、遊べる状態で置けます。席、手札、選べる手、山札と捨て札、残りの席はコンピューター。テーブルの色はメニューで選んだもの、カードと乱れ具合はこのページで選んだものになります。 |
| `pageTableGame` | Game | ゲーム |
| `pagePileSeed` | Pile seed | 山のシード |
| `pageDrawCard` | Draw a card | 1枚引く |
| `pageStockPile` | Stock | 山札 |
| `embedTurn` | Turn over | 裏返す |
| `embedBad` | Those are not cards. Write them as AS KH 10D (and JOKER, RULES or BLANK), or in the deck's one-letter codes. A hand holds at most four jokers, two rules cards and two blanks. | カードとして読めません。AS KH 10D のように（JOKER、RULES、BLANK も使えます）、またはデッキの1文字のコードで書いてください。1つの手札にはジョーカー4枚、ルールカード2枚、白紙2枚までです。 |
| `pageEmbed` | Embed a hand | 手札を埋め込む |
| `pageEmbedNote` | Put a hand of cards on any web page: enter the card ids, choose a size and copy one of the two snippets. The iframe needs no script on your page; the tag needs one script line. | どんな手札でも、どのウェブページにも置けます。カードIDを入力し、大きさを選んで、どちらかをコピーしてください。iframe ならページにスクリプトは要りません。タグならスクリプトを1行加えます。 |
| `pageEmbedCards` | Cards | カード |
| `pageEmbedSize` | Size | 大きさ |
| `pageSizeSmall` | Small | 小 |
| `pageSizeMedium` | Medium | 中 |
| `pageSizeLarge` | Large | 大 |
| `pageAsFrame` | As an iframe | iframe で |
| `pageAsTag` | As one tag | タグ1つで |
| `klondike` | Klondike | クロンダイク |
| `freecell` | FreeCell | フリーセル |
| `spider` | Spider | スパイダー |

## Game tags

| Tag | English name and search words | Japanese name and search words |
| --- | --- | --- |
| `trick-taking` | Trick taking, trick-taking games | トリックを取る, とりっくをとる, トリックテイキング, とりっくていきんぐ |
| `shedding` | Shedding, hand shedding, shedding games | 手札をなくす, てふだをなくす, 手札を減らす |
| `matching` | Matching, matching cards | 同じカードをそろえる, おなじかーどをそろえる, カード合わせ |
| `fishing` | Fishing, fishing games | カードを聞く, かーどをきく, カードをもらう |
| `rummy` | Rummy, rummy games, melds | ラミー, らみー, ラミー系 |
| `capture` | Card capture, capture games | カードを取り合う, かーどをとりあう, カード取り |
| `comparing-ranks` | Comparing ranks, rank comparison, higher card | カードの強さ比べ, かーどのつよさくらべ, 数字比べ |
| `solitaire` | Solitaire, solitaires, patience, single-player card games | ソリティア, そりてぃあ, 一人用カードゲーム, ひとりようかーどげーむ |
| `open-tableau` | Open tableau, face-up tableau | 表向きの場札, おもてむきのばふだ, 場札がすべて表向き |
| `sequence-building` | Sequence building, building sequences | カードを順に並べる, かーどをじゅんにならべる, 順番に重ねる |
| `foundation-building` | Foundation building, build foundations | 組札を作る, くみふだをつくる, 組札作り |
| `partnership` | Partnership, partnership games, team play | ペアで対戦, ぺあでたいせん, チーム戦 |
| `scoring` | Scoring, point scoring | 得点で競う, とくてんできそう, 点数を競う |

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

and in Japanese:

```
使い方: toranpu <コマンド> [オプション]

トランプ1組と12種類のカードゲームです。配り方はシードで決まります。

  toranpu games                     12種類のゲーム。言葉を足すと種類で探せます
  toranpu deal --seed 42            シードでシャッフルして13枚ずつ4人に配ります
  toranpu deal -n 2 -e 5 -s 42      5枚ずつ2人に配り、残りも表示します
  toranpu deal hearts --seed 42     そのゲームの最初の配り方を席ごとに表示します
  toranpu play euchre --seed 42     コンピューター同士で1ゲーム行い、勝者を表示します
  toranpu play hearts -s 42 --text  同じゲームを、すべての手を言葉で表示します
  toranpu check saved.json          保存したゲームかどうか確かめます（--stdin も可）

オプション:
  -s, --seed <n>       1以上の整数。同じシードなら同じ札が配られます
  -p, --players <n>    人数（指定しなければ、そのゲームのふつうの人数）
      --size <n>       ゲームの長さ（ゲームごとの単位。games で確認できます）
  -n, --hands <n>      deal: 何人に配るか（指定しなければ4）
  -e, --each <n>       deal: 1人あたりの枚数（指定しなければ全部配ります）
      --text           play: すべての手を言葉で表示します
  -j, --json           JSON で出力します（形式 1）
      --csv            CSV で出力します
      --stdin          check: 保存したゲームを標準入力から読みます
      --lang <code>    en、ja、fr のどれか（既定はシステムの言語）
      --no-color       色を付けません（NO_COLOR にも従います）
  -h, --help           このヘルプ
  -v, --version        バージョン

シードを指定しない場合は新しく選び、同じ結果を再現できるよう標準エラーに
表示します。終了コード: 0 完了、1 指定された内容を実行できなかった
（保存したゲームではなかった）、2 コマンドの誤り。
```
