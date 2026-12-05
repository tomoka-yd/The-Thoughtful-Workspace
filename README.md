# The Thoughtful Workspace

研究職で培った課題発見・情報整理・業務改善の経験と、ソフトウェア開発への取り組みを伝える、Tomokaの転職用個人サイトです。Workで制作したデザインを、Astroのコードを読みながら保守・拡張できる形に移植しました。

## 開発環境

Astro 7.4.13、TypeScript 6.0.3、Astro Check 0.9.12。Node.js 22.23.4 以上と npm 9.6.5 以上が必要です。実装環境は Node.js 26.13.0、npm 11.20.0 です。閲覧中心のサイトなので、AstroでHTMLを静的生成し、作品は Markdown と Content Collections で管理します。フォントは Fontsource のパッケージから自サイトで配信します。

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

開発は `npm run dev`、本番出力の確認はビルド後に `npm run preview` を実行し、それぞれターミナルに表示されるローカルURLを開きます。

## 主な構成

| パス                                          | 役割                                                     |
| --------------------------------------------- | -------------------------------------------------------- |
| `src/pages/`                                  | トップと作品詳細のルーティング                           |
| `src/layouts/`                                | HTML共通枠とプロジェクト詳細の共通枠                         |
| `src/components/`                             | ナビ、セクション、作品カード、共通UI                     |
| `src/content.config.ts`、`src/content/works/` | 作品の型とMarkdownデータ                                 |
| `src/data/`                                   | プロフィール、Skills、連絡先                        |
| `src/styles/`                                 | トークン、リセット、文字組み、Workから移植したレイアウト |
| `src/assets/`、`public/`                      | ビルドで処理する画像と公開用ファイル                     |
| `docs/design/`                                | 統合設計メモとWorkプロトタイプ一式                       |

## 更新方法

- **作品を追加** — `src/content/works/` 内の既存ファイルを参考に、英小文字とハイフンのファイル名でMarkdownを作ります。`order` が表示順、`featured` が代表カード、既定ではカードに掲載されます。詳細を公開する場合は `detail: project-detail` を設定します。ファイル名が詳細URLになり、Markdown本文を1カラムで表示します。現在はLabFlowの詳細を掲載しています。最後に型チェックとビルドを実行します。
- **プロフィール・Skills** — `src/data/profile.ts` と `src/data/skills.ts` を編集します。「現在の取り組み」は `src/components/sections/About.astro` の末尾にあります。
- **作品画像** — 画像を `src/assets/` に入れ、Markdownの `cover` に相対パス、`coverAlt` に画像の内容を記載します。実画像へ差し替えたら `coverCaption` を更新または削除します。Aboutのイラストは `About.astro` の画像importとキャプションを更新します。
- **外部リンク** — 作品はMarkdownの `demo`（Demo）、`website`（Website）、`github`（GitHub）、公開予定でURLが未確定の場合は `plannedLinks: [demo, github]` のように種別を指定すると「準備中」と表示されます。URLを設定すると公開リンクになり、どちらの指定もなければ非表示です。本人の連絡先は `src/data/links.ts` の `href` に設定します。Emailには `mailto:` を使用できます。

## GitHub Pagesへの仮公開

公開予定先は [The Thoughtful Workspace](https://tomoka-yd.github.io/The-Thoughtful-Workspace/) です。GitHubの **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選択します。設定後、変更を確認して `main` へコミット・pushすると、自動で **Deploy to GitHub Pages** が実行されます。再実行するときは **Actions → Deploy to GitHub Pages → Run workflow** で `main` を選択します。デプロイは `main` の実行に限ります。

ワークフローは次の2ジョブで構成します。

1. **build** — ソースを取得し、Node.js 26.13.0 をセットアップします。Pages情報を取得し、`npm ci` でロックファイルどおりに依存関係を入れ、`npm run check`、`npm run build` を実行します。成功した `dist/` を次のジョブに渡す成果物としてアップロードします。
2. **deploy** — buildの成功を待ち、Pagesへの書き込み権限とOIDCトークンの発行権限を使って成果物を公開します。完了後はActionsの実行結果に表示される公開URLを開きます。

### 環境変数とローカル確認

| 変数 | GitHub Pages | ローカル既定 |
| --- | --- | --- |
| `SITE_URL` | `https://tomoka-yd.github.io` | 未設定 |
| `BASE_PATH` | `/The-Thoughtful-Workspace` | `/` |

`SITE_URL` はホストのURL、`BASE_PATH` はサイトを置くパスです。通常の開発では設定不要です。デプロイ設定と同じサブパスを使う場合は、ビルドとプレビューの両方に環境変数を渡します。

```sh
export SITE_URL=https://tomoka-yd.github.io
export BASE_PATH=/The-Thoughtful-Workspace
npm run build
npm run preview
```

プレビューは表示されたローカルポートの `/The-Thoughtful-Workspace/` を開きます。確認後は `unset SITE_URL BASE_PATH` で通常のルート開発に戻せます。独自ドメインのルートに移すなら、GitHub Pages側で独自ドメインを設定し、ワークフローの `SITE_URL` をそのオリジン、`BASE_PATH` を `/` に変更します。

公開後はトップとLabFlow詳細の直接アクセス、往復リンク、モバイルナビ、画像・favicon、canonicalとOGP画像のURLを確認します。[GitHub Pagesのカスタムワークフロー](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [AstroのGitHub Pagesガイド](https://docs.astro.build/en/guides/deploy/github/)

現在の名前表記は資料に合わせた仮表記です。作品カバーはWorkの仮素材です。LabFlowのMVP・本人とAIの担当実績、LABRIDGEの制作状況、公開画像・外部リンク、正式URLの確認状況は [backlog](docs/backlog.md) に記載しています。

## 引き継ぎ資料

- [設計とデータの流れ](docs/architecture.md)
- [技術選定・資料間の差分](docs/decision-log.md)
- [移植と検証記録](docs/implementation-log.md)
- [Astro学習ガイド](docs/astro-learning-guide.md)
- [後続ミッション](docs/backlog.md)
- [Workデザイン引き継ぎ](docs/design/prototype/HANDOFF.md)

Gitの初期ブランチは `main` です。学習時は `learning/astro`、個別機能は `feature/*` を用途に応じて作成できます。
