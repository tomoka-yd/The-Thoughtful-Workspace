# Chapter 04｜Content Collections

## 学習目標

Markdownから一覧に表示される値と、詳細本文になる文字列がどう分かれるか理解する。スキーマを作り、データを誤って入力したときに検証で気づけるようになる。

## 読み込み・検証・取得は別の処理

**コレクション**は、同じ形を持つコンテンツの集合です。**ローダー**は入力を読み込み、Astroが扱うエントリーへ取り込みます。**スキーマ**は項目の型や許容値などを宣言する検証ルールです。Astro v7のこの例では `astro/loaders` の `glob()` が複数のローカルファイルを読み、`astro/zod` の `z` がメタデータを検証します。

Markdown先頭の `---` はYAMLで書いた**メタデータ**です。下はMarkdown本文です。.astroファイルの同じ区切りにはJavaScript／TypeScriptを書くので、エラーを読んでいるときはどちらの種類のファイルか確認します。

### 練習用プロジェクトの最小構成

以下を練習用プロジェクトに置きます。既に `src/content.config.ts` があれば設定を統合してください。ここでは `pages/notes/index.astro` が `notes` コレクションを使います。

<!-- sample: src/content.config.ts -->
```ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '*.md' }),
  schema: z.object({
    title: z.string().min(1),
    order: z.number().int().positive(),
    detail: z.boolean().default(false),
  }),
});

export const collections = { notes };
```

<!-- sample: src/content/notes/first.md -->
```markdown
---
title: はじめての読書ノート
order: 1
detail: true
---

この段落は詳細ページで表示する本文です。
```

<!-- sample: src/pages/notes/index.astro -->
```astro
---
import { getCollection } from 'astro:content';
const notes = (await getCollection('notes')).sort((a, b) => a.data.order - b.data.order);
---
<!doctype html>
<html lang="ja">
  <head><meta charset="utf-8" /><title>Astroの練習</title></head>
  <body>
    <main>
      <h1>読書ノート</h1>
      <ul>{notes.map(({ data }) => <li>{data.title}</li>)}</ul>
    </main>
  </body>
</html>
```

`export const collections` に登録した名前が `getCollection()` の引数になります。戻り値はPromiseなので、`await` で取得結果を待ちます。`data` が検証済みメタデータ、`id` がエントリーを識別する値です。本文をHTMLとして表示するときはChapter 05の `render()` を使います。

`order: "1"` と引用符で囲むと文字列です。このスキーマの `z.number()` は数値を要求するため、入力ミスとして扱われます。任意項目にする `optional()` と、省略時の値を補う `default()` は役割が違います。この例では `detail` を省略したエントリーに `false` が入ります。

## 現行の作品データを読む

[content.config.ts](../../../src/content.config.ts) では `works` コレクションが `src/content/works/*.md` を読みます。[labflow.md](../../../src/content/works/labflow.md) の `detail: project-detail` は詳細生成に使い、省略時は `card-only` です。`featured` はカードの見せ方に使う別の値です。

```ts
// 現行スキーマの一部
detail: z.enum(['card-only', 'project-detail']).default('card-only'),
stack: z.array(z.string()).min(1),
cover: image(),
coverAlt: z.string().default(''),
```

`enum()` は許可した値だけを通します。`stack` は1件以上の技術名を要求します。`image()` はスキーマ関数へAstroが渡す画像ヘルパーです。Markdownのローカル画像パスを、表示コンポーネントで使える画像メタデータに解決します。作品ごとに参照パスが違っても、カードは共通の入力形で受け取れます。

WordPressのカスタム投稿とフィールド設計に似ていますが、このサイトの入力はリポジトリ上のファイルです。編集・レビューはGit、公開反映はビルドです。投稿が数件で本文も不要ならTypeScriptの配列で管理する選択もあります。本文を書き、リンク・画像を検証し、複数のページに接続するならコレクションの効果が出ます。

## 理解度確認・実践ミッション

- **目的** — データの検証と詳細生成の条件を見分ける。
- **対象ファイル** — 練習用の `src/content/notes/`、`src/content.config.ts`、一覧ページ。
- **ヒント** — 2件目を追加し、必須項目や数値の型を一時的に変えてエラーを読む。
- **達成条件** — 順番が変わること、誤った値を直すとチェックとビルドが通ることを説明できる。

## 公式資料

- [Content Collections](https://docs.astro.build/en/guides/content-collections/)
- [Content Loader API](https://docs.astro.build/en/reference/content-loader-reference/)
- [Zod API](https://zod.dev/api)

---

[← Chapter 03](03-layouts.md) · [目次へ戻る](README.md) · [Chapter 05 →](05-routing.md)
