# アーキテクチャ

## ページとレイアウト

`src/pages/index.astro` はトップのセクション配置と作品の取得・並べ替えを担当します。`src/pages/works/[slug].astro` は `getStaticPaths()` で `detail: case-study` の作品だけ詳細パスを作り、`render()` で本文と見出しを取得します。

`BaseLayout.astro` はhead、ナビゲーション、スキップリンク、mainを共有します。`CaseStudyLayout.astro` は作品のタイトル、画像、メタ情報、目次を組み立て、本文をslotで受け取ります。

## 作品データ

```text
Markdown frontmatter → glob loader → Zod schema → getCollection()
                                             ├→ index.astro → Works → ProjectCard
                                             └→ [slug].astro → CaseStudyLayout
Markdown本文 → render() → Content → slot → 詳細ページのHTML
Markdown各章 → render() → headings → TableOfContents → 目次
```

作品カードと詳細には同じ `CollectionEntry<'works'>` を渡します。画像・リンク・タグはそれぞれ表示コンポーネントで共有します。プロフィール・Skills・Now・連絡先は `src/data/` に集約しています。

## CSSとブラウザでの処理

`global.css` がリセット、トークン、文字組み、ワークスペースのスタイルをレイヤー順に読み込みます。`workspace.css` は共通レイアウト、ナビゲーション、トップページ、共有部品を管理します。`case-study.css` は詳細レイアウト、目次、Markdown本文のルールを管理し、`global.css` から同じ `workspace` レイヤー内で読み込みます。Aboutの段落間隔と作品カード内の折り返しは各コンポーネントのスコープ付きCSSです。

`SiteNavigation.astro` の処理済み `<script>` が `drawer.ts` と `current-location.ts` をブラウザへ配信します。前者はネイティブdialogの操作、後者は表示位置に応じた `aria-current` の更新を担当します。JSが無効なモバイルでは `noscript` 内のナビが利用できます。

## SSG

`npm run build` でContent Collectionsのスキーマを検証し、トップとLabFlow詳細のHTML、CSS、ブラウザ用スクリプト、画像、フォントを `dist/` に出力します。設計資料と元プロトタイプは `docs/` に収録しています。
