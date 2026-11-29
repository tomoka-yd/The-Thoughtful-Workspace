# Chapter 06｜データ処理とTypeScript

## 学習目標

入力データの実行時検証と、開発時に型を使う処理を区別する。作品リンクの3状態を、型・表示条件・HTMLの役割に分けて説明する。

## 二つのチェックを区別する

ZodのスキーマはMarkdownから読んだ値を読み込み時に**実際に検証**します。TypeScriptは、検証された値を使うコードについて、存在しないプロパティに触れていないか、必要な値を忘れていないかを**開発時に検査**します。TypeScriptでURL型を宣言しても、サイトが実際に公開されたかまでは分かりません。公開扱いにするタイミングは編集者が決め、URLが準備できてから登録します。

`CollectionEntry<'works'>` は `works` のエントリーに対応する型です。`import type` は型だけを参照し、実行時のimportを生成しません。たとえば `ProjectCard` で `work.data.stack` は文字列の配列として扱えます。

## 3状態を持つProjectLinks

[ProjectLinks.astro](../../../src/components/works/ProjectLinks.astro) では、作品詳細への内部リンクと、外部リンクを別々に判断します。内部リンクはカード上で `detail === "project-detail"` のとき、作品IDからURLを作ります。`onDetailPage` が真なら自己リンクを出しません。

外部リンクはキー・表示名・URLの候補を組にします。次のコードは現行の抜粋です。

```ts
const externalLinks = [
  { key: "demo", label: "Demo", href: demo },
  { key: "website", label: "Website", href: website },
  { key: "github", label: "GitHub", href: github },
] as const;
const visibleExternalLinks = externalLinks.filter(
  ({ key, href }) => href || plannedLinks.includes(key),
);
```

`as const` は `key` を一般的な `string` に広げず、`"demo"` などの文字列リテラル型として保ちます。これにより `plannedLinks.includes(key)` の受け取り型に合います。`filter()` は表示対象だけ残し、その後の `map()` が実際の要素を作ります。`filter()` の結果にも `href` がない準備中の項目が残るのがポイントです。

| URL | `plannedLinks` にあるか | 結果 |
|---|---|---|
| あり | ある／ない | 公開リンクとして `a` を生成 |
| なし | ある | 「準備中」の `span` を生成 |
| なし | ない | その項目は描画しない |

スキーマの `z.url({ protocol: /^https?$/ }).optional()` は、未入力を許容してHTTP(S)のURLを検証します。公開後も、そのキーが `plannedLinks` に残っていればURLが優先されます。準備中の表示は標準のテキストで、クリックやTab移動の対象になりません。

## 順序とデータの扱い

`index.astro` の `sort((a, b) => a.data.order - b.data.order)` は、取得した配列をその場で並べ替えます。このページはその配列を表示用に使っています。共有配列やReactのstateを並べ替える場合は、コピーしてから `sort()` する方法や非破壊の `toSorted()` を選ぶと、別の利用者への影響を避けられます。作品を増やす際は `order` を重複させない運用が意図を明確にします。現行スキーマは個々の正整数を検証しますが、別ファイル間の一意性は検証していません。

今の3種なら固定配列と条件で読む方が簡潔です。将来、編集者が任意のラベルや順序を指定したくなれば、リンクオブジェクトの配列をスキーマで表す選択が出てきます。条件が増えるまでは、公開状態の判定を各カードへ分散させず、一つの部品で扱うのが保守しやすいです。

## 理解度確認・実践ミッション

- **目的** — データの変更だけで表示状態が変わる範囲を確認する。
- **対象ファイル** — 練習コピーの作品Markdown、`content.config.ts`、`ProjectLinks.astro`。
- **ヒント** — 3状態を一件ずつ比較する。公開済みの練習には自分で起動したローカルURLを使い、公開用データには書き込まない。
- **達成条件** — HTMLの `a`／`span`／要素なしを区別でき、外部リンクの状態を変えてもLabFlowの内部リンク条件が変わらない。

## 公式資料

- [Astro TypeScript](https://docs.astro.build/en/guides/typescript/)
- [TypeScriptのリテラル型](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types)
- [Content Collections](https://docs.astro.build/en/guides/content-collections/)

---

[← Chapter 05](05-routing.md) · [目次へ戻る](README.md) · [Chapter 07 →](07-css.md)
