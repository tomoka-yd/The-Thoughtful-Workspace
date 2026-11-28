# このサイトで学ぶAstro

## 読む順序

1. `src/pages/index.astro` でトップの構造を見ます。
2. `src/content/works/labflow.md` と `src/content.config.ts` で編集データとスキーマの対応を確認します。
3. `src/components/sections/Works.astro` から `src/components/works/ProjectCard.astro` をたどります。
4. `src/pages/works/[slug].astro` から `src/layouts/ProjectDetailLayout.astro` と `BaseLayout.astro` を読みます。
5. `src/components/navigation/SiteNavigation.astro` から `src/scripts/` を読むと、ブラウザで動く箇所を確認できます。

## Astroファイルの読み方

`---` で挟まれたフロントマターは、今回は静的ページを作るときに実行されます。`index.astro` ではそこで `getCollection('works')` を呼び、その下のテンプレートに結果を渡します。テンプレートはHTMLと、`{work.data.title}` のような式を組み合わせた表示定義です。

`ProjectCard.astro` の `Props` は親から渡されるデータの型です。ReactのPropsと同じように入力を表しますが、このカードはビルド時にHTMLへ変換されます。`BaseLayout.astro` の `<slot />` は呼び出し側の子要素を差し込む場所です。プロジェクト詳細ではこの中に `ProjectDetailLayout.astro` の表示が入り、さらにそのslotへMarkdown本文が入ります。

ページファイルの場所はURLに対応します。`index.astro` は `/`、`works/[slug].astro` は動的なパスのひな形です。静的生成では `getStaticPaths()` が `detail: project-detail` の作品のslugと対応するデータを列挙します。現在は `labflow` のみです。WordPressでカスタム投稿のスラッグとテンプレートを結びつける考え方に近く、今回はMarkdownをローカルで読み、全ページをビルド時に作ります。

```text
作品のMarkdown → Content Collectionsで検証 → index.astroで取得・ソート
→ WorksのProps → ProjectCardのProps → ビルド時にHTML出力

同じ作品 → getStaticPathsでURL確定 → renderで本文と見出しを取得
→ ProjectDetailLayoutのslot → 作品詳細の静的HTML
```

## CSS・JavaScript・SSG

`BaseLayout.astro` が読み込む `src/styles/global.css` はサイト全体のスタイルの入口です。`About.astro` の `<style>` はAstroがセレクタをスコープ化し、About内の段落間隔に適用します。共通の色や寸法は `tokens.css` から参照できます。

`SiteNavigation.astro` の `<script>` はViteで処理され、生成したHTMLを開いたあとブラウザで実行されます。ドロワー操作とスクロールに応じた現在地更新はここにあります。ビルド後は `dist/index.html` と `dist/works/labflow/index.html` を見比べ、HTMLの段階で作品の内容が入っていることを確認できます。

AstroのIslands Architectureでは、静的なHTMLの一部に `client:*` を指定し、必要なコンポーネントだけをブラウザで動かせます。このサイトはネイティブなdialogと少量のTypeScriptで操作を実現できるため、UIフレームワークのIslandは使っていません。

## 読解・改修課題

| ミッションと目的 | 対象ファイルと調査内容 | 前提・ヒント | 達成条件 |
| --- | --- | --- | --- |
| 01 作品表示の流れを読む | `labflow.md`、`content.config.ts`、トップ、`Works.astro`、`ProjectCard.astro`、`[slug].astro`。タイトルがどのように届くか追う | TypeScriptのオブジェクトとProps。テンプレートの変数を親へたどる | 同じタイトルが2画面に出る経路を説明できる |
| 02 学習ブランチで作品を追加 | `src/content/works/` とスキーマ。必須項目、画像パス、順序、URLを調べる | Markdown frontmatter、相対パス。既存ファイルを比較する | 一覧に反映し、詳細の有無が設定どおりでチェックとビルドが通る |
| 03 開発状況を一覧にも表示 | スキーマ、3作品のMarkdown、`ProjectDetailLayout.astro`、`ProjectCard.astro`。現在の値と表示場所を調べる | Zod、型推論、CSS。許容値と表示名の関係を整理する | 型で制約した状態が一覧・詳細で揃い、表示が区別できる |
| 04 技術別フィルター | `Works.astro`、`ProjectCard.astro`、スキーマ、`src/scripts/`。技術データとイベント処理の責務を調べる | DOMイベント、配列の絞り込み、アクセシビリティ。静的なデータの渡し方とIslandの要否を検討する | キーボードで操作でき、全件・絞り込み・0件と件数を確認できる |
