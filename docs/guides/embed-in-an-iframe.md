---
title: Embed in an iframe
section: how-to
order: 20
description: Show a hand on a page that cannot run your scripts, with an iframe of the embed page.
---

To use an iframe you do not need to write any code. It shows one hand, unaffected by your page's styles.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Toranpu in an iframe</title>
  </head>
  <body>
<iframe
  src="https://johnmorrisdotca.github.io/toranpu/embed/?hand=AS+KH+QD+JC+TS&amp;size=medium&amp;lang=en"
  title="A hand of cards"
  width="360"
  height="200"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>
  </body>
</html>
```

## The address

| Parameter | Values | Default |
| --- | --- | --- |
| `hand` | card ids, such as `AS+KH+10D` | five cards |
| `card` | one card id, instead of `hand` | none |
| `size` | `small`, `medium`, `large` | `medium` |
| `lang` | `en`, `ja`, `fr` | the reader's language |
| `design`, `back`, `back-colour`, `mark` | the look of the cards | the element's defaults |
| `face-down`, `flip` | `true`, `false` | `false` |

[Elements](../ELEMENTS.md#embed-a-hand) lists every parameter and the messages that the frame sends.

## Notes

- Give the frame a `title` and a size. In a frame 360 pixels wide, a height of 160, 200 or 360 fits five cards at `small`, `medium` or `large`, including the credit line.
- The frame stores nothing and loads nothing from another site.
