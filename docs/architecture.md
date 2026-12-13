# アーキテクチャ

## ページとレイアウト

`src/pages/index.astro` はトップのセクション配置と作品の取得・並べ替えを担当します。`src/pages/works/[slug].astro` は `getStaticPaths()` で `detail: project-detail` の作品だけ詳細パスを作り、`render()` で本文を取得します。

`BaseLayout.astro` はhead、ナビゲーション、スキップリンク、mainを共有します。`ProjectDetailLayout.astro` はタイトル、カバー、技術タグ、TYPE・STATUS・ROLE、公開状況に応じた導線を組み立てます。本文はslotで受け取り、1カラム内で本文幅を抑え、画像は必要に応じて広く表示します。

初回表示で見出し用フォントが遅れて差し替わるのを抑えるため、`BaseLayout.astro` で Cormorant Garamond の Latin 600 normal と 600 italic の WOFF2 を preload します。

## 作品データ

```text
Markdown frontmatter → glob loader → Zod schema → getCollection()
                                             ├→ index.astro → Works → ProjectCard
                                             └→ [slug].astro → ProjectDetailLayout
Markdown本文 → render() → Content → slot → 詳細ページのHTML
```

作品カードと詳細には同じ `CollectionEntry<'works'>` を渡します。画像・リンク・タグはそれぞれ表示コンポーネントで共有します。プロフィール・Skills・連絡先のデータは `src/data/` にあります。現況はAbout末尾に掲載します。

## CSSとブラウザでの処理

`global.css` がリセット、トークン、文字組み、ワークスペースのスタイルをレイヤー順に読み込みます。`workspace.css` は共通レイアウト、ナビゲーション、トップページ、共有部品を管理します。`project-detail.css` は詳細レイアウトとMarkdown本文のルールを管理し、`global.css` から同じ `workspace` レイヤー内で読み込みます。Aboutの段落間隔と作品カード内の折り返しは各コンポーネントのスコープ付きCSSです。

`SiteNavigation.astro` の処理済み `<script>` が `drawer.ts` と `current-location.ts` をブラウザへ配信します。前者はネイティブdialogの操作、後者はトップページの表示位置に応じた `aria-current` の更新を担当します。JSが無効なモバイルでは `noscript` 内のナビが利用できます。

## SSG

`npm run build` でContent Collectionsのスキーマを検証し、トップ、LabFlow詳細、Personal Website詳細のHTML、CSS、ブラウザ用スクリプト、画像、フォントを `dist/` に出力します。設計資料と元プロトタイプは `docs/` に収録しています。

## GitHub Pagesへの配信

`main` のpushまたは手動実行でGitHub Actionsが起動し、静的ファイルをGitHub Pagesに渡します。

```text
ソース取得 → npm ci → 型チェック → Astro SSG → dist/ をアップロード
                                                       ↓
                                         GitHub Pagesへデプロイ
```

公開時の `SITE_URL` と `BASE_PATH` はワークフローからAstroへ渡します。明示的な内部リンクと `public/` の素材URLは `import.meta.env.BASE_URL` を起点に組み立てます。ページ内アンカーと外部URLはそのまま使います。ローカルの画像import・`astro:assets`・CSSの相対 `url()` はAstroとViteの出力に任せます。canonicalと `og:url` は生成ページのパス、`og:image` はベース付きの公開画像パスをサイトURLと組み合わせます。
