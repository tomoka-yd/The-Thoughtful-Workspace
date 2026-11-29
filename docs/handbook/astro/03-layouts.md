# Chapter 03｜レイアウト設計

## 学習目標

ページ共通の枠、詳細ページ専用の枠、コンテンツを分けて読めるようになる。`<slot />` に何が入るかを、呼び出し元から説明できるようになる。

## Slotの最小例

**レイアウト**は、ページ間で繰り返す文書の骨組みを持つAstroコンポーネントです。**slot**は呼び出し元が渡したマークアップを挿入する場所です。練習用プロジェクトで、以下の2ファイルを作り `/layout-demo/` を開きます。

<!-- sample: src/layouts/ExampleLayout.astro -->
```astro
---
interface Props { title: string }
const { title } = Astro.props;
---
<!doctype html>
<html lang="ja">
  <head><meta charset="utf-8" /><title>{title}</title></head>
  <body>
    <header><a href="/">練習サイト</a></header>
    <main><slot /></main>
  </body>
</html>
```

<!-- sample: src/pages/layout-demo.astro -->
```astro
---
import ExampleLayout from '../layouts/ExampleLayout.astro';
---
<ExampleLayout title="レイアウトの練習">
  <h1>このページの本文</h1>
  <p>この段落と見出しがmainへ入ります。</p>
</ExampleLayout>
```

`title` は値としてPropsへ届き、タグの間に書いた見出しと段落はslotへ入ります。Reactの `children` と同じように呼び出し側の内容を配置できますが、Astroでは `<slot />` がテンプレート上の挿入位置です。複数箇所が必要なら名前付きslotを使えます。メイン本文しか差し替えない段階では、既定のslotだけで構造が読みやすくなります。

## 現行は枠が二層ある

[BaseLayout.astro](../../../src/layouts/BaseLayout.astro) が `html lang="ja"`、ページタイトル、説明、共通CSS、サイトナビ、スキップリンク、`main` を担います。ルートに対応するファイルは、内容の取得とレイアウト選択を担います。詳細専用の [ProjectDetailLayout.astro](../../../src/layouts/ProjectDetailLayout.astro) は作品タイトル・カバー・技術タグ・TYPE/STATUS/ROLE・公開状況に応じたリンクを組み立てます。

```text
[slug].astro が Content を生成
  → ProjectDetailLayout の slot へ Markdown本文
      → BaseLayout の slot へ 詳細全体
          → HTML文書の main に収まる
```

`projectDetail` は詳細表示時のナビやメタ情報の切り替えに使われます。トップで使うセクションリンクと、詳細からトップのセクションへ戻るリンクでhrefを組み立てる条件が違います。新しいページを追加する場合は、まずそのページに必要なナビの振る舞いを決めます。作品のデータ型が必要な枠を、一般的なページに流用する必要はありません。

`Astro.site` は設定したサイトURLを参照できるAPIです。現行のレイアウトはそれを使ってcanonical（検索エンジン等に示す正規URL）やOGP（共有カード用メタ情報）を組み立てます。正式なURLの設定値はビルド時に必要です。詳細はChapter 11へ。

## 比較と応用

WordPressの共通ヘッダー・フッターと同じく、全ページで変わる情報を一元化できます。Astroでは呼び出し側からPropsとslotの入力を意識すると、どの枠が何を受け取るかが明確です。固定ページが2枚しかなく、仕様差が大きい場合は共通枠1個から始め、記事や製品のような同型のページが増えてから専用レイアウトを足すと規模に合います。

このサイトの1カラム詳細は、本文に読める幅を設け、単独画像・コード・表には広い領域を使えるようにしています。二層のレイアウトというコード構造と、1カラムという画面構造は別の判断です。

## 理解度確認・実践ミッション

- **目的** — 複数ページで共通の文書枠を共有する。
- **対象ファイル** — `ExampleLayout.astro` と練習ページ2枚。
- **ヒント** — 両方に必要な要素と、ページ固有の内容を分ける。タイトルは値、本文はマークアップとして渡す。
- **達成条件** — 二つのURLに固有の `title` と本文があり、共通枠の変更が両方に反映される。

## 公式資料

- [Layouts](https://docs.astro.build/en/basics/layouts/)
- [Slots](https://docs.astro.build/en/basics/astro-components/#slots)
- [Astro API Reference](https://docs.astro.build/en/reference/api-reference/)

---

[← Chapter 02](02-components.md) · [目次へ戻る](README.md) · [Chapter 04 →](04-collections.md)
