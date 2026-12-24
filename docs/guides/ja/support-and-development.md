---
title: テーマ、対応状況、開発
section: explanation
order: 17
description: テーマの設定、アクセシビリティ、対応ブラウザーと実行環境、対応言語、今後の予定、開発の方法です。
---

## テーマの設定

ゲーム自体は何も描画しないので、テーブルの見た目は自由に決められます。Toranpu が描くカードの裏面には、下の[描画の設定](#描画の設定)にあるカスタムプロパティが使えます。

実際にテーマを設定した例が、デモのテーブルです。[Kazoku UI](https://www.npmjs.com/package/@johnmorrisdotca/kazoku-ui) の共通スタイルシートと、デモ専用の [`demo/toranpu.css`](../../../demo/toranpu.css) を使います。どちらのファイルも、色と大きさはすべて `:root` の CSS カスタムプロパティです。[デモのテーブル](../../theming.md#the-demos-table)に、各プロパティのライトとダークでの値と、テーブルを複製して見た目を変える方法を載せています。

### 描画の設定

裏面と、通常および4色の表面をページに SVG として置くとき、カスタムプロパティを使えます。要素にはさらに、カードの幅、裏返す時間、フォーカスリングを決める3つのプロパティがあります。[docs/theming.md](../../theming.md) に各プロパティと、何の色を決めるか、既定値を載せています。

## アクセシビリティ

カードには「スペードのキング」や「裏向きのカード」のような、スクリーンリーダー用の名前が付きます。独自のカードでは、デザインの `label` か要素の `label` 属性が名前になります。手札では全カード、山では枚数と一番上のカードを読み上げ、テーブルは手番を知らせる `polite` の行を保ちます。`flip` 付きのカードはボタンです。Tab で移動し、Enter または Space で裏返せます。フォーカスリングには `--toranpu-focus` を使います。動きを減らす設定の端末では、裏返し、手札の移動、回転のアニメーションを省きます。カードは画像なので、ドラッグや長押しで文字を選択できません。

## 対応ブラウザーと実行環境

ES2020 モジュールに対応するブラウザーなら動きます。Chrome、Edge、Firefox、Safari は2020年以降のものに対応し、Node 22 以降、Deno、Bun でも動きます。ポリフィルが必要な機能はありません。要素にはカスタム要素と Shadow DOM が必要ですが、現行のブラウザーはすべて対応しています。手札はコンテナークエリーで置き場所に合わせて縮みます（Chrome と Edge 105、Safari 16、Firefox 110 以降。いずれも2022年の版です）。SVG と Web Audio API が動くところなら、描画と音も使えます。デモと要素は Chromium と WebKit（Safari のエンジン）で、スマートフォンの画面サイズとタッチ操作を使って検査しています。

## 対応言語

ゲーム名、カード名、各手の表示文、コマンドラインは英語、日本語、フランス語に対応しています。コマンドラインでは `--lang` かシステムの設定で言語を選びます。要素とビルダーからの埋め込みは `lang="fr"`、または言語が `fr-*` のページに対応します。デモでは英語と日本語を切り替えられます。初回はブラウザーの言語に従い、アドレスに `?lang=ja` または `?lang=en` を指定することもできます。**日本語とフランス語は収録済みで、母語話者の確認はまだです。訂正を歓迎します。** [docs/strings-ja.md](../../strings-ja.md) に日本語の全表示文を英語と並べて載せ、[docs/strings-fr.md](../../strings-fr.md) ではフランス語も同じように載せています。訂正には[報告用テンプレート](https://github.com/johnmorrisdotca/toranpu/issues/new?template=fix-a-translation.md)が使えます。[docs/games.md](../../games.md) のルールは今のところ英語のみです。

## 今後の予定

- デモサイトとコマンドラインでソリティアを遊べるようにします（`toranpu klondike --seed 7`）。
- ラミー500と、ユーカーでパートナー抜きでプレイするルールを追加します。
- ゲームごとにコンピューターの強さを選べるようにします。
- ルールのページを日本語にします。
- React フックと組み合わせられるよう、手札と山の要素でテーブル全体の要素を作ります。
- 絵柄を増やします。イングリッシュパターンは収録済みです。追加するのは、出典でパブリックドメインまたは CC0 と確認できた絵柄に限ります。

賭けのある遊びと、サーバーが必要なネットワーク対戦は、意図して入れていません。このパッケージを作るきっかけになったサイトは子どもも使うので、賭け、チップ、配当は扱いません。ゲームは単純なデータなので、自分のサーバーでやり取りできます。

[課題一覧](https://github.com/johnmorrisdotca/toranpu/issues)でアイデアや要望を受け付けています。

## 開発

Biome はファミリーの共通設定で整形とリントを検査します。`pnpm check` はビルド、配布パッケージの動作確認、Vitest の V8 カバレッジ下限の検証を行います。CI では Playwright がデモとドキュメントを開き、スクリーンショットの比較と axe によるアクセシビリティ検査も実行します。

```sh
pnpm install --frozen-lockfile
pnpm check             # lint, types, coverage, build, package and source size
pnpm lint              # Biome formatting and lint checks
pnpm test:coverage     # Vitest with its coverage floors
pnpm test:cli          # the command line, as a child process
pnpm test:package      # pack it as npm does, install it and import every entry
TORANPU_TEST_PORT=8951 pnpm test:demo # Playwright browser tests, screenshots and axe
pnpm test:frameworks   # the framework examples, built from the packed tarball and played
pnpm test:readme       # every TypeScript and JavaScript example in the README and guides, type-checked and run
pnpm screenshots:readme  # retake the README's pictures into docs/images (builds the demo first)
```

画像はメンテナーの Mac で撮影し、見た目が変わったときだけ撮り直します。`docs/images` にあり、npm でインストールするパッケージには入りません。
