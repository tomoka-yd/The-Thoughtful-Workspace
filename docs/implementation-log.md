# 実装・検証記録

| Workの実装 | Astroへの移植 | 理由 |
| --- | --- | --- |
| home.html に一体化したHTML | indexとHero、Works、About、Skills、Now、Links | ページ構成と各セクションの責務を追いやすくする |
| 各HTMLのヘッダー・フッター | BaseLayout、SiteNavigation、SiteNav、Footer | ナビとページ枠を共通化する |
| 固定の作品カードとLabFlow詳細 | Markdown、Content Collections、動的ルート | 一つの作品データを一覧・詳細で参照できるようにする |
| 手書きの目次とプレースホルダー枠 | Markdownの見出しと引用、TableOfContents | 編集に合わせて目次を生成し、本文の執筆をMarkdownで完結させる |
| style.css | トークン、リセット、文字組み、ワークスペース | 元の寸法・クラスを保ち、変更箇所を調べやすくする |
| preview.js | drawer.ts、current-location.ts | 設計確認用の起動処理を除き、閲覧時の操作を型付きで実装する |
| assets/ | src/assets/、Astro Image、favicon | SVGを再利用し、作品画像の寸法と読み込み方法を管理する |

CSS Gridで作品カードとケースを配置し、`clamp()` で見出し・左右余白を調整します。`@layer` でリセットからレイアウトまでの順序を定義し、ケース本文のスタイルはネイティブのCSS Nestingでまとめています。`:has()` はモーダル表示中の背景スクロール抑止に使用します。

スキップリンク、フォーカスリング、ネイティブdialog、`aria-current`、Reduced Motionを実装しました。装飾SVGは空のalt、作品の仮画像には可視キャプションを付与しています。実スクリーンショットを追加するときは内容を説明するaltを設定します。

## 検証

- `astro check` はエラー・警告・ヒント各0件。
- `astro build` でトップと3作品の静的HTMLを生成し、スキーマが同期されることを確認。
- macOSのChromeで、320・375・639・640・768・959・960・1024・1199・1200・1440pxの各幅で4ページを確認。横スクロールなし、画像と同一ページ内のアンカーが有効、サイドバーと目次が指定幅で切り替わることを確認。
- 375pxと1440pxでトップ・LabFlow詳細を撮影し、Workプロトタイプと視覚比較。指定フォントの適用、詳細の担当・リンク行の追加、装飾画像のアスペクト比調整を確認。
- ドロワーの開閉、Tab操作、Escape、背景クリック、フォーカス復帰、ページ内リンク選択時の本文フォーカス、幅変更時の閉鎖を確認。スキップリンク、PC・SP目次、現在地表示、動きの軽減、JS無効時のモバイルナビも確認。
- ブラウザのコンソールエラーおよび検証中のHTTPエラーは0件。暫定ドメインでcanonical・OGPが出力されることを別ビルドで確認し、最終のローカル出力には暫定ドメインを含めていない。
- トークン同士のコントラスト比を確認。白と主ボタンのブラウンは4.96:1、補足文字色と紙色は4.72:1、Deep SageとSage Washは5.11:1。
- 未検証はSafari・Firefox、実機、スクリーンリーダー、WCAG 2.2 AAの全項目、未設定の外部リンク、および公開ホスト上のSNS表示。

## 2026-11-28 作品詳細ページの再編

- Content Collectionsの `detail` で詳細ページの生成とCase Study導線を制御した。トップには3作品を掲載し、LabFlowの詳細のみを生成する。
- Demo・Website・GitHubは作品データにURLがある項目を表示し、導線がない場合はリンク欄を生成しない。AboutからLP制作の記述を外した。
- `npm run check` はエラー・警告・ヒント各0件。`npm run build` はトップとLabFlow詳細の2ページを生成した。LABRIDGE・Personal Websiteの旧詳細URLはローカルで404を確認した。
- macOSのChromeで375・768・1024・1440pxのカード表示、横スクロールの有無、LabFlow目次の着地と現在地表示を確認した。375pxでTab、Enter、Escape、フォーカス復帰、ドロワー内のリンクから本文へのフォーカス移動を確認した。
- Safari・Firefox・実機での検証は未実施。現在は作品外部URLが未設定のため、外部リンクの遷移先の検証は対象外。

## 2026-11-28 ケーススタディCSSの分離（Phase 1）

- `workspace.css` と `global.css` から詳細専用ルールを移し、`case-study.css` を追加した。行数は `workspace.css` 841 → 717、`global.css` 110 → 39、`case-study.css` 203行。移動元2ファイルと移動先の合計は951 → 959行。
- 前後のCSSを構文解析し、633宣言についてセレクターごとの順序、レイヤー、適用条件、値、`!important` の有無を照合した。
- macOSのChromeで375／639／640／768／959／960／1024／1199／1200／1440pxのトップ・LabFlow詳細を比較し、対象要素のComputed Stylesと座標が一致した。スクリーンショットは32組中31組でピクセル一致した。375pxのトップの初回撮影では約0.05%のRGB値に差があったが、比較対象のComputed Stylesと座標は一致した。目次の着地・現在地、カードのhoverとfocusの同時成立、Reduced Motion時のドロワー、Tab・Escape・フォーカス復帰も確認した。
- `npm run check` はエラー・警告・ヒント各0件。`npm run build` はトップとLabFlow詳細の2ページを生成した。Safari・Firefox・実機での前後比較は未実施。
## 2026-11-28 Worksカードのリンク表示

- 構成変更の差分 `fb24bca` を確認。未設定リンクの仮表示はそこで廃止され、現行3作品の外部URLは未設定。修正前のビルドにもLabFlowの内部リンクはあり、すべてのリンクが消える状態は再現しなかった。
- `ProjectLinks.astro` でケーススタディの内部リンクと外部URLを別々に判定し、内部リンクの文言を「Read Case Study」にした。
- 型チェックはエラー・警告・ヒント各0件。ビルドは2ページ。Chromeで375／768／1024／1440pxの表示とLabFlow詳細への遷移を確認した。作業ツリー外の一時データでも、3作品それぞれの外部リンクの表示・遷移を確認した。公開先そのものの検証はURL未設定のため対象外。

## 2026-11-28 公開予定リンクの表示

- LabFlowはDemo・GitHub、LABRIDGEはWebsite・GitHub、Personal WebsiteはGitHubを公開予定に設定。現行データでは5項目を準備中のテキストとして表示する。
- 型チェックはエラー・警告・ヒント各0件。本番ビルドはトップとLabFlow詳細の2ページを生成。
- macOSのChromeで375／768／1024／1440pxを確認。未設定の準備中項目がリンクやTab移動の対象にならないこと、対象外項目の非表示、LabFlow詳細への遷移を確認した。一時データで公開URLを設定し、5項目がリンクに切り替わり遷移することも確認した。実公開先の確認はURL未設定のため対象外。

## 2026-11-28 プロジェクト詳細への再構成

- `ProjectDetailLayout.astro` と `project-detail.css` で詳細を1カラム化した。スタイルの読み込み順と `workspace` レイヤーを引き継いだ。目次コンポーネントと専用CSSを削除し、`current-location.ts` ではトップナビの処理と既存の説明コメントを維持した。
- `detail: project-detail` から既存の詳細URLを生成する。Worksの導線は「View Project」。ヘッダーにカバー、技術タグ、TYPE・STATUS・ROLE、外部導線を表示し、本文後に「← All Works」を置いた。
- LabFlowのMarkdownをOverview・Features・Technical Highlightsに再配置し、保留分を `docs/labflow-content-notes.md` に退避した。旧本文の各段落が現行本文または保留メモに原文で残ることを確認した。実スクリーンショットの差し替えは対象外。
- `npm run check` はエラー・警告・ヒント各0件。`npm run build` でトップとLabFlow詳細の2ページを生成。
- macOSのChromeで375／616／639／640／768／1024／1440pxを確認。詳細の3見出し・1カラム・ヘッダー情報・準備中の外部導線、About画像、横スクロールの有無、「View Project」と「← All Works」の遷移、戻った後のトップナビの現在地を検証した。375pxでは両ページでTab・Escape・フォーカス復帰を確認し、トップのドロワー内アンカーへのフォーカス移動も確認した。
- Safari・Firefox・実機での確認は未実施。実際の外部公開先はURL未設定のため検証対象外。

## 2026-11-30 GitHub Pagesの公開準備

- 開始時点は `main` の `92b793b`。既存の `astro.config.mjs` の変更とワークフローの公開先環境変数を引き継いだ。
- `deploy.yml` を作成し、`main` へのpushと手動実行を設定した。ビルドジョブで `npm ci`、型チェック、SSGを行い、成功した成果物をデプロイジョブへ渡す。ワークフローのYAMLを解析し、トリガー・権限・ジョブの依存関係を確認した。
- ブランド、作品詳細、戻りリンク、詳細からトップへのナビ、favicon、OGP画像のパスをAstroのベースURLに対応させた。既存のハッシュ処理、画像処理、Markdownのカバー参照は継続した。
- Astro 7.4.13、Node.js 26.13.0、npm 11.20.0で検証した。`npm run check` はエラー・警告・ヒント各0件。ルートとPages用の両ビルドでトップとLabFlow詳細の2ページを生成した。
- Chromeで通常の `npm run dev` とPagesのサブパスを再現した静的配信を、375／768／1024／1440pxで確認した。詳細の直接アクセスと行き来、デスクトップナビ、モバイルドロワーとEscape・フォーカス復帰、アンカー、現在地、素材、canonical・OGPを確認した。意図しないHTTPエラー、コンソールエラー、横スクロールは検出されなかった。
- GitHub上のActions実行、公開後確認、Safari・Firefox・実機は未実施。今回の作業は公開前のローカル準備まで。

## 2026-12-01 仮公開後改善 Phase 1

- `chore/update-works-card` の `c09734b` から作業。本人が追加したGitHub Actionsタグと、既に削除済みのEmail行を維持した。
- LabFlowとLABRIDGEの仮図版を制作状況のデバイスSVGに変更した。Personal Websiteは公開中のHomeをChromeで1440×810と375×760で取得し、縮小した画面をPC・スマートフォンのSVG内に配置した。比較用のShotmint画像は今回の入力から確認できなかった。 その後、スマートフォン側のみ、更新済みのLabFlow図版が見えるローカルビルドのHomeを375×875で撮影して差し替えた。PC側の撮影素材とフレームは維持した。
- Personal Websiteの説明、担当、開発方法、公開リポジトリへのリンクを更新した。LinksのGitHubとWantedlyを設定した。GitHubリポジトリはAPIで公開状態とPagesの有効化を確認し、Chromeでカードからの遷移を確認した。プロフィール2件もChromeでHTTP 200を確認した。
- Astro Checkはエラー・警告・ヒント各0件、ビルドは2ページ。Chromeの375／768／1024／1440pxでWorksの3画像、横スクロール、はみ出し、LabFlow詳細への往復を確認した。About・Skills・Now・LabFlow詳細本文は変更前とテキスト・寸法・確認したComputed Stylesが一致した。Safari・Firefox・実機は未実施。
