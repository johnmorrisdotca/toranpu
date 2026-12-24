---
title: Plain HTML and CDNs
section: how-to
order: 18
description: Show a hand of cards on a plain page with one script tag from jsDelivr or unpkg.
---

A page needs no build step: one module script from a CDN registers the `<toranpu-hand>` element, and the element draws the cards its attributes name.

## jsDelivr

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Toranpu from jsDelivr</title>
  </head>
  <body>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/toranpu@2/dist/element-define.js"></script>
<toranpu-hand
  cards="AS KH QD JC TS"
  size="medium"
  lang="en"
></toranpu-hand>
  </body>
</html>
```

## unpkg

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Toranpu from unpkg</title>
  </head>
  <body>
<script type="module" src="https://unpkg.com/@johnmorrisdotca/toranpu@2/dist/element-define.js"></script>
<toranpu-hand
  cards="AS KH QD JC TS"
  size="medium"
  lang="en"
></toranpu-hand>
  </body>
</html>
```

## Notes

- Use `<script type="module">`. The element is an ES module.
- The address names the major version (`@2`), so a release that changes what you use is one you choose.
- Cards are written as ids, such as `AS KH 10D` (`TS` is the ten of spades).
