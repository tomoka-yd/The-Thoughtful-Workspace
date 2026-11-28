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
