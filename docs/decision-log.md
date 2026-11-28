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

## 2026-11-28 作品外部リンクの公開状態

作品データの既存URLフィールドを公開済みのリンクに使う。URLが未設定で `plannedLinks` に種別があれば「準備中」、両方の指定がなければ非表示になる。公開時は既存のURLフィールドに公開先を設定する。準備中の表示には `span` を使用し、ケーススタディの内部リンクは従来どおり `detail` で判定する。
