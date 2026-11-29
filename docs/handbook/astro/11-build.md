# Chapter 11｜ビルドと開発環境

## 学習目標

開発・型チェック・本番ビルド・プレビューの目的を説明し、障害を工程ごとに切り分ける。練習用Astroを起動し、静的ホストに何を渡すか判断できるようになる。

## 現行環境と練習環境を用意する

教材の基準はAstro 7.4.13です。[package.json](../../../package.json) にはAstro、TypeScript、Astro Check、Prettierやフォントの依存関係があります。`engines` にはNode.js 22.23.4以上、npm 9.6.5以上が記載されています。まず `node -v` と `npm -v` でローカルのバージョンを確認します。

既存プロジェクトを読む・動かすときは、ルートディレクトリで実行します。

```sh
npm ci
npm run dev
```

`package-lock.json` は解決された依存関係を記録します。`npm ci` はロックファイルに従って依存関係をインストールするので、他の環境と揃えやすくなります。開発サーバーはターミナルに出たURLを開きます。止めるには実行中のターミナルでCtrl+Cを使います。

**新規サイトの練習**では、既存リポジトリの外から次を実行します。対話式セットアップでは最小構成を選びます。

```sh
npm create astro@latest astro-reading-lab
cd astro-reading-lab
npm install --save-exact astro@7.4.13
npm run dev
```

生成時に依存関係をインストールした場合も、バージョン固定は教材と揃えるための操作です。プロジェクト生成ツールが将来別の設定を用意した場合は、`package.json` と実際のバージョンを確認します。サンプルを置く場所はこの練習プロジェクトの中です。型検査を使う際は `@astrojs/check` と `typescript` が必要で、プロンプトに従って追加するか、基準プロジェクトの依存関係を参照します。現行のポートフォリオ側には既に入っています。練習用の `package.json` に `check` スクリプトがなければ、`npx astro check` を実行するか、`npm pkg set scripts.check="astro check"` で追加してから `npm run check` を使います。

## 各コマンドが確認するもの

| コマンド | 目的 | 成功しても別に確認すること |
|---|---|---|
| `npm run dev` | 編集を素早く見ながら開発する | 公開用のファイルが生成されるか |
| `npm run check` | AstroとTypeScriptの診断を取る | 実際のクリック動作やレイアウト |
| `npm run build` | SSGで配信用アセットを作る | ホストの設定や公開URL |
| `npm run preview` | ビルドされた出力をローカルで配信する | 実際のホストの配信設定 |
| `npm run format:check` | Prettierで整形状態を確認する | 型や振る舞い |

`tsconfig.json` は型検査に使うプロジェクト設定です。依存関係の更新やコード整形に手を広げず、エラーが出た工程を先に切り分けると、何が原因で直ったか確認しやすくなります。`format` は書き換える操作なので、差分を見たいときは先に `format:check` を使います。

## 静的サイトを公開する

[astro.config.mjs](../../../astro.config.mjs) の `output: 'static'` に従い、ビルドは `dist/` にファイルを生成します。現在はトップとLabFlow詳細の2ページです。生成済みのHTML・CSS・画像・JSを配信するので、静的ホストのビルドコマンドと公開ディレクトリを設定します。WordPressではサーバー・PHP・DBが必要な構成が一般的ですが、この方式では公開先にそれらを置く必要はありません。秘密が必要な処理やリクエスト毎の機能が必要になってからサーバー側構成を検討します。

現行は `SITE_URL` を設定値に読み込み、`Astro.site` がある場合にcanonicalとOGPの絶対URLを出します。正式なURLは自分が公開するホストの実URLを使います。公開環境でトップ、詳細の直接アクセス、画像、ナビ、canonicalの実値を確認します。この教材はルートからの配信を前提に説明します。サブパス配信では `base` と、`/` 始まりの既存リンクを合わせて検討します。

## カードが消えたときの切り分け

現行の変更過程では、起動したままの開発サーバーでLabFlowが欠け、本番ビルドには含まれたケースがありました。同じポートで開発サーバーを再起動すると復帰しました。原因となった内部キャッシュの種類までは特定されていません。

1. いま開いているURLと、実際に起動しているプロジェクトを照合する。
2. Markdownのメタデータがスキーマと合い、一覧の取得条件から外れていないか調べる。
3. 新しくビルドし `dist/index.html` とプレビューを確認する。
4. 開発時だけ症状があるなら、開発サーバーを再起動して再現性を見る。ビルドでも欠ける場合は読み込みやフィルタまで戻る。

## 理解度確認・実践ミッション

- **目的** — 開発中と配信前の結果を区別して検証する。
- **対象ファイル** — `package.json`、`astro.config.mjs`、練習プロジェクトの `dist/`。
- **ヒント** — 出力を先に予測し、プレビューで一覧と詳細へ直接アクセスする。
- **達成条件** — 生成されたHTMLを特定でき、型・ビルド・ブラウザー操作それぞれの確認結果を別に報告できる。

## 公式資料

- [Install and Setup](https://docs.astro.build/en/install-and-setup/)
- [CLI Reference](https://docs.astro.build/en/reference/cli-reference/)
- [Deploy your Astro Site](https://docs.astro.build/en/guides/deploy/)
- [Upgrade to Astro v7](https://docs.astro.build/en/guides/upgrade-to/v7/)

---

[← Chapter 10](10-accessibility.md) · [目次へ戻る](README.md) · [Chapter 12 →](12-refactoring.md)
