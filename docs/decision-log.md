# 設計判断

| 対象 | 判断と理由 |
| --- | --- |
| デザイン | 指示書の実装範囲、統合メモの構成、HANDOFFのトークン・寸法、Work版の見た目を採用。添付カンプは世界観の確認に使用。 |
| 詳細の目次 | 添付カンプにはSP本文横の目次がある。HANDOFFに合わせ1200px未満をネイティブdetails、1200px以上を右側のsticky目次にした。 |
| 作品名と技術 | 統合メモの最終案に合わせPersonal Websiteを採用。自身のサイトはAstro採用済み。LABRIDGEの資料には「採用予定」とあるため、その状態で表示。 |
| 詳細ページ | Work版はLabFlowの詳細カンプを収録。実装指示に合わせ3作品の詳細を同一レイアウトで生成し、LABRIDGEは計画に基づく内容を掲載。 |
| 画像・URL | WorkのSVGを使用し、図版に仮素材の表示を付けた。未設定のリンクはテキスト表示。サイドバーの連絡先アイコンからは掲載状況に移動できる。 |
| タイポグラフィ | Work版は端末フォントに依存していたため、HANDOFF指定のフォントをFontsourceから自己配信。英字見出し・等幅は使用ウェイトとLatinに絞り、日本語とInterは可変フォントを使用。 |
| About | 指示書にあるWordPress実務テストと有償LPトライアルを、統合設計の経歴に追記。 |
| レイアウト調整 | 狭い作品カードと詳細見出しの折り返し、320pxでも収まる見出しサイズ、フォーカス移動とJS無効時のナビを追加。 |
| 技術構成 | Astro、Markdown、Content Collections、TypeScript、CSSを使用。コンテンツの管理と表示が中心のためReact、MDX、Tailwind、Sass、GSAP、外部CMSは導入対象外。 |
| 依存関係 | Astroが静的生成、TypeScriptとAstro Checkが型検査、Fontsourceが指定フォントの配信を担当。Chrome検証用Playwrightは一時環境にインストール。 |
| 公開URL | `SITE_URL` 設定時にcanonicalとOGPの絶対URLを出力する。公開先は未確定。 |

共有画像はWorkの植物SVGと配色から作成したサイト共通のPNGです。公開前の差し替え先は `public/social-card.png` です。カード内のスクリーンショットはWork提供素材を継続使用しています。

## 2026-11-28 作品詳細ページの再編

LabFlowのケーススタディを主力の導線とし、LABRIDGEとPersonal Websiteの紹介はトップのカードに集約する。AboutにはWordPressの実務テスト合格を掲載し、LP制作は公開サイトの掲載対象から外す。

動的ルートを継続し、`detail` の `card-only`（既定）と `case-study` で詳細生成とCase Study導線を制御する。代表カードの装飾を表す `featured` は独立させる。Demo・Website・GitHubは該当する公開URLがある場合に表示する。補助作品の既存Markdown本文は編集資料としてソースに保持する。

## 2026-11-28 ケーススタディCSSの分離（Phase 1）

詳細レイアウト・目次・Markdown本文の指定を `case-study.css` に集約し、共通の画像枠、ボタン、ナビゲーションの指定は既存の管理場所に置く。詳細側のスタイルはMarkdownの生成要素にも届くため、既存のグローバルセレクターを使用する。

`global.css` では `workspace.css` に続けて同じ `workspace` レイヤーへ読み込む。共有の `.art` より詳細の `.case-cover` を後に置き、詳細内の基本宣言と画面幅による上書きの順序を引き継ぐ。重複宣言は次段階で個別に判断する。
## 2026-11-28 作品外部リンクの公開状態

作品データの既存URLフィールドを公開済みのリンクに使う。URLが未設定で `plannedLinks` に種別があれば「準備中」、両方の指定がなければ非表示になる。公開時は既存のURLフィールドに公開先を設定する。準備中の表示には `span` を使用し、ケーススタディの内部リンクは従来どおり `detail` で判定する。

## 2026-11-28 プロジェクト詳細への再構成

LabFlowの詳細をOverview、Features、Technical Highlightsの3セクションに再構成する。他の作品でも利用できるよう `detail: project-detail` と `ProjectDetailLayout` を使用し、URLは `/works/labflow/` を維持する。本文は1カラムで読み幅を45remに抑え、単独画像・コード・表は利用可能な幅を使う。技術タグとTYPE・STATUS・ROLEは作品データから表示する。

目次を廃止し、現在地判定はトップナビに使用する。既存本文で未確定の掲載予定メモ、Challenges、Development Process、Roadmapは [掲載保留メモ](labflow-content-notes.md) に退避した。実画面の提供後にFeaturesの画像を追加できる。

## 2026-11-30 GitHub Pagesの仮公開

Astroの静的生成を活かし、GitHub Pagesに `dist/` を配信する。GitHub Actionsでロックファイルから依存関係を再現し、型チェックとビルドを通過した成果物だけをデプロイする。公式のGitHub Pages Actionsを使い、ビルド工程を個別ステップとして実行する。ビルド用Node.jsはローカルで検証した26.13.0に固定する。

公開先の `SITE_URL` と `BASE_PATH` は手動設定を引き継ぎ、ワークフローの環境変数に集約する。Pages Actionはサイト情報の取得・成果物の公開に使い、フレームワークによる設定の自動書き換えは使わない。通常開発ではルート、GitHub Pagesではリポジトリのサブパス、独自ドメインのルート配信へ移る場合は環境変数で切り替える。

## 2026-12-01 仮公開後のWorks画像と掲載情報

3作品で同じPCのSVGフレームを使用する。LabFlowとLABRIDGEは制作状況を表示し、Personal Websiteは公開中のHomeをPCとスマートフォンの幅で撮影してフレーム内に配置する。各ファイルは既存の `cover` で指定し、画面素材が揃った時点でファイルを交換できる。Personal Websiteの開発方法は任意の `developmentMethod` で管理する。Linksには公開プロフィールへの2リンクを配置する。

## 2026-12-05 仮公開後改善 Phase 4 — 表示要素の整理

外部レビューを受け、トップの番号付き補助ラベルを整理し、Heroはサイト名と研究・制作活動の説明を中心にした。詳細の作品種別とSkillsの技術タグは、内容を知る手がかりとして維持する。独立したNowの内容はWorks・Skillsと重なるため、現況の紹介をAboutの末尾にまとめる。

Skillsのグループは、英語名と日本語説明が同じ分類を示していたため、日本語見出し一段に統一する。

## 2026-12-10 印刷・PDF向けのレイアウト

画面の植物背景とナビゲーションは、印刷時にのみ省く。用紙には氏名とサイト名を残し、白地に本文と作品画像を配置する。Worksは画像と紹介を横に並べ、カードやSkillsの各グループの途中に改ページが入りにくくする。印刷時だけ読み込まれるカスケードレイヤーにまとめる。
