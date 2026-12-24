# Limits

Every limit, its value, and the constant or function that defines it. See also [the README's Limits section](../README.md#limits--制限).

| Limit | Value | Defined by |
| --- | --- | --- |
| Players | depends on the game, from 2 to 8 | `CARD_GAME_TABLES` |
| Game length | one of the game's sizes | `CARD_GAME_TABLES` |
| Seed | a whole number; random seeds are 1 to 2,147,483,647 | `randomSeed` |
| Deck used by the games | 52 cards, no jokers (the card designs include two) | `DECK_SIZE` |
| Saved game format | 1 | `SAVE_FORMAT` |
| Id of your own card | letters, digits, `-`, `_`, `.` or `:`, up to 40 | `CUSTOM_CARD_ID` |
| Name of a registered design or back | kebab case, up to 40 characters, not a built-in name | `registerCardDesign`, `registerCardBack` |
| Text in the middle of a back | 12 characters | `mark` |
| Picture or logo for a back | a `data:image/`, `https:`, `http:` or same-site URL; when the back is used as an image, only `data:image/` loads | `safeImageUrl` |
| Languages | English, Japanese and French | `STRINGS` |
