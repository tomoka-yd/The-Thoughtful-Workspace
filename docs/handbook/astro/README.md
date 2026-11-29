# Astro実践虎の巻

**The Thoughtful Workspace Edition**  
全14章と目次

HTML・CSSでの制作経験を足場に、Astroを初めて学ぶための実践解説書です。題材は The Thoughtful Workspace の `main`、コミット `a6839e7`（Astro 7.4.13）。現行の作品データがHTMLになる経路を読み、最後は別のAstroサイトを自分で組み立てます。

## 推奨学習順序

初回は第1部から順に読みます。**00〜03で実行場所と部品のつながり、04〜06でMarkdownからHTMLへの流れ**をつかむと、後半のCSSやJavaScriptがどの段階で働くか判断しやすくなります。コードを実行しながら読みたい場合は、先に [Chapter 11の練習環境](11-build.md#現行環境と練習環境を用意する) を用意してください。

各章は単独でも読み返せます。現行の抜粋はファイルへのリンクを添え、練習例は置き場所と呼び出し元を示します。練習例は別プロジェクトに置きます。特にChapter 05の例はChapter 04のファイルを前提とします。Chapter 09のReact Islandは現行にない発展例で、練習用にReact統合が必要です。

## 第1部｜Astroの基礎

- [00 プロジェクト全体像](00-overview.md) — Astroの用途と実行場所をつかむ
- [01 Astroの基本構文](01-syntax.md) — フロントマター・テンプレート・ディレクティブ
- [02 コンポーネント設計](02-components.md) — Propsと部品の責務
- [03 レイアウト設計](03-layouts.md) — 共通枠とslot

## 第2部｜データとページ生成

- [04 Content Collections](04-collections.md) — Markdownの読み込みと検証
- [05 ルーティングとSSG](05-routing.md) — 生成するURLを決める
- [06 データ処理とTypeScript](06-typescript.md) — 型と公開状態を読む

## 第3部｜実務的なUI実装

- [07 CSSアーキテクチャ](07-css.md) — レイヤーとScoped CSSの分担
- [08 レスポンシブ設計](08-responsive.md) — WorksとAboutのクエリを検証する
- [09 クライアント側JavaScript](09-client-scripts.md) — 標準操作とHydration
- [10 アクセシビリティ](10-accessibility.md) — HTMLの意味とフォーカス

## 第4部｜開発・保守・実践

- [11 ビルドと開発環境](11-build.md) — 開発から静的公開まで
- [12 リファクタリングと設計判断](12-refactoring.md) — 変更履歴と前後比較
- [13 実践演習](13-practice.md) — 別サイトを自力で組み立てる

## 既存資料との使い分け

- [Astro学習ガイド](../../astro-learning-guide.md) — このリポジトリの短い読解ガイド
- [設計資料](../../architecture.md) — プロジェクトの構造と責務
- [学習記録](../../learning-log.md) — 本人の学習と試行の履歴
- [Backlog](../../backlog.md) — 次の作業と自力改修ミッション

公式資料は各章末にあります。APIの使用可否は、学習環境にインストールしたバージョンと照合してください。[Astro v7の公式移行ガイド](https://docs.astro.build/en/guides/upgrade-to/v7/)
