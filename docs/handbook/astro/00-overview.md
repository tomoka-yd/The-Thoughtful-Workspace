# Chapter 00｜プロジェクト全体像

## 学習目標

Astroが何をしているかを、ブラウザーで動くReactアプリや手書きHTMLと比較して説明できるようになる。次に、このサイトの一つの作品が一覧と詳細に届く経路を、自分でファイルを開いてたどる。

## Astroは何を作るのか

AstroはWebサイトを組み立てるフレームワークです。ページをHTMLとしてレンダリングし、必要なCSSやJavaScriptを組み合わせて配信できます。記事、ドキュメント、ポートフォリオのように、まず内容を読みたいサイトでは、リンクや文章を含むHTMLを先に用意し、操作に必要な部分だけJavaScriptで補えます。

| 作り方 | 何を担当するか | このサイトのような一覧なら |
|---|---|---|
| 手書きの静的HTML | 作者が配信するHTMLを直接書く | カードを追加するたびにHTMLを編集する |
| React | UIをコンポーネントとして記述するライブラリ | クライアント中心の構成では、ブラウザーがコンポーネントを実行して一覧を作る。React自体もサーバーレンダリングに使える |
| Next.js | Reactを土台にルーティング・レンダリングなどを提供するフレームワーク | 静的生成やサーバーでの描画も選べる。静的HTMLを作れる点はAstroと共通 |
| Astro | ページやコンテンツからHTMLを構築し、必要に応じて対話部分を追加するフレームワーク | 作品データから一覧と詳細を生成し、ドロワーや現在地表示にだけブラウザー用の処理を付ける |

WordPressのテーマで投稿一覧を組み立てたことがあれば、「データを渡してテンプレートがHTMLを返す」点は似ています。一般的なWordPressはデータベースから投稿を取り出してリクエスト時に描画し、キャッシュを併用します。このサイトではMarkdownを読み、公開する前にHTMLを作ります。

## いつ、どこで動くか

**レンダリング**は、データとテンプレートを組み合わせて表示を生成する処理です。**SSG**（Static Site Generation）は、公開用ビルドの段階で各URL用のHTMLを生成する方式です。Astroはアダプターを使うオンデマンドレンダリングも扱えます。その場合、そのページの.astroのサーバー側コードはリクエスト時に実行できます。

| 段階 | このプロジェクトの例 |
|---|---|
| 開発時 | Astroの開発サーバーがリクエストに応じてページを用意し、変更を反映する |
| 本番ビルド時 | Markdownの検証、作品の並べ替え、詳細パスの列挙、HTML生成をNode.js環境で行う |
| 配信時 | 静的ホストが生成済みのHTML・CSS・画像・ブラウザー用JSを返す |
| 閲覧時 | ブラウザーがHTMLを表示し、ドロワー操作やスクロールに応じたJSを実行する |

開発中にNode.jsのプロセスが動くことと、公開先でリクエストごとにNode.jsが必要になることは別です。まず `astro.config.mjs` を開きます。

```js
// 現行の設定から抜粋
output: 'static',
trailingSlash: 'always',
site: process.env.SITE_URL || undefined,
```

静的出力を選び、詳細URLでは末尾スラッシュを使います。`SITE_URL` は公開URLが決まったときにビルド環境から渡す値です。普段の閲覧時にブラウザーから設定を書き換える仕組みではありません。

## ディレクトリを読む順序

```text
src/
├── pages/               URLの入口
│   ├── index.astro
│   └── works/[slug].astro
├── layouts/             ページ共通枠と詳細の枠
├── components/          見出し、カード、ナビなど
├── content.config.ts    作品データの読み込みと検証
├── content/works/       Markdownの作品データ
├── data/                プロフィールなどのTypeScriptデータ
├── assets/              ビルドで処理する画像
├── scripts/             ブラウザーの操作
└── styles/              レイヤー、トークン、レイアウト
public/                   ファイル名を保って配信する素材
docs/                     設計、実装履歴、学習記録
```

```mermaid
flowchart LR
  A["LabFlowのMarkdown"] --> B["Content Collectionsで読み込み・検証"]
  B --> C["index.astro: 全作品を並べ替える"]
  C --> D["Works → ProjectCard → HomeのHTML"]
  B --> E["works/[slug].astro: 詳細対象を選ぶ"]
  E --> F["ProjectDetailLayout → LabFlow詳細のHTML"]
  D --> G["ブラウザー: ドロワーなどの操作"]
  F --> G
```

**Content Collections**はコンテンツの読み込み・検証・取得を扱うAstroの仕組みです。Chapter 04で詳しく扱います。ここでは [LabFlowのデータ](../../../src/content/works/labflow.md) の `title` と `detail` を探し、[トップの入口](../../../src/pages/index.astro) と [詳細の入口](../../../src/pages/works/%5Bslug%5D.astro) がそれぞれ何を選ぶか読んでみてください。一覧と詳細でタイトルを別々に管理する必要がなく、更新箇所を減らせることがこの設計の利点です。

CMSが必要になるのは、たとえば編集者がGitを使わずに更新したいときです。反対に一人で更新する資料サイトなら、MarkdownとGitの履歴だけで運用しやすい場合があります。何を使うかは更新頻度・編集者・公開方式から決めます。

## 理解度確認・実践ミッション

- **目的** — 画面から一つの情報を選び、元データと実行場所を特定する。
- **対象ファイル** — `labflow.md`、`index.astro`、`ProjectCard.astro`、`drawer.ts`。
- **ヒント** — タイトルはデータを運ぶ経路を、メニューはクリックイベントを受け取る経路を調べる。
- **達成条件** — タイトルと開閉処理について、編集箇所・HTML生成時点・閲覧時の実行有無をそれぞれ言える。

## 公式資料

- [Why Astro?](https://docs.astro.build/en/concepts/why-astro/)
- [Project Structure](https://docs.astro.build/en/basics/project-structure/)
- [On-demand Rendering](https://docs.astro.build/en/guides/on-demand-rendering/)

---

[目次へ戻る](README.md) · [Chapter 01 →](01-syntax.md)
