---
title: デッキ、音、カードの絵柄
section: how-to
order: 12
description: デッキの使い方、カードの音、裏面と表面の選び方や作り方です。
---

## トランプのデッキ

```ts
import { cardName, cardShortName, dealRound, shuffledDeck, writeCards } from "@johnmorrisdotca/toranpu/deck";

const deck = shuffledDeck(42);                  // [{ suit: "clubs", rank: 3 }, …]: the same order for seed 42, always
const { hands, rest } = dealRound(deck, 4, 5);  // four hands of five, dealt one card at a time round the table
cardName(hands[0][0]);                          // "three of clubs"
hands[0].map(cardShortName).join(" ");          // "3♣ K♣ 10♦ A♥ 2♦"
rest.length;                                    // 32
writeCards(deck);                               // "pvOZziGxjrXCNQoybFwJnDstTEelhRBaPAVuSHLdkKUmcMYIgqWf": a letter a card
```

カードは `{ suit, rank }` で表し、エースは1、キングは13です。デッキは新品のトランプの並び（スペード、ハート、ダイヤ、クラブの順で、それぞれエースからキングまで）に従って、`A`〜`Z`、続いて `a`〜`z` の52文字で表します。配られたカードはアドレス、JSON の本文、ファイル名にそのまま入れられます。

## カードの音

対戦テーブルで鳴らせる、実物のカードを録音した音です。デッキを混ぜる、カードを配る、めくる、場に置く、トリックのカードを集める、手札を扇状に広げる音があります。テーブルが再生を求めるまで鳴らず、最初の音を鳴らすときまでデータも取得しません（`@johnmorrisdotca/toranpu/card-sounds`）。

オプション、属性、すべての例と表は [docs/CARDS.md](../../CARDS.md#card-sounds) にあります。

## カードの裏面

このファミリーのすべてのカードゲームで使う裏面を、ここにまとめています。定番の赤、定番の青、ドット入りのインク色の3種類を、各カードと同じ100×140の枠に SVG で描きます。色を変えたり、サイト名を入れたり、自分の絵で作ったりできます（`@johnmorrisdotca/toranpu/card-backs`）。

オプション、属性、すべての例と表は [docs/CARDS.md](../../CARDS.md#card-backs) にあります。

## カードの絵柄

カードの表面は裏面と同じ枠に SVG で描きます。通常（既定）、4色、キング、クイーン、ジャックの絵が入った伝統的なイングリッシュパターン、写実的な絵柄があります。カードは画像なので、ドラッグや長押しで文字を選択できません（`@johnmorrisdotca/toranpu/card-faces`）。

オプション、属性、すべての例と表は [docs/CARDS.md](../../CARDS.md#card-designs) にあります。

## 独自のブランド

サイト独自のカードを作れます。独自の裏面、標準のカードに付ける独自の表面、既存のデッキにはないカードも、標準のカードと同じように描画し、裏返し、手札や山やテーブルに並べられます。Toranpu に他社の商標やブランドのデザインは同梱していません。同梱している絵は、Toranpu のために描いたものか、CC0 またはパブリックドメインのものです。作者は [docs/credits.md](../../credits.md) に載せています。

オプション、属性、すべての例と表は [docs/CARDS.md](../../CARDS.md#your-own-branding) にあります。
