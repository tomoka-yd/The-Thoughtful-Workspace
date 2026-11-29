# Chapter 01｜Astroの基本構文

## 学習目標

一つの.astroファイルを見て、データを用意する部分とHTMLを生成する部分を区別する。Reactの見慣れた構文を足場に、`Astro.props` とAstroのディレクティブを使う理由を理解する。

## 最小例を実行する

`.astro` ファイルでは、先頭を `---` で囲んだ領域を**コンポーネントスクリプト**または**フロントマター**と呼びます。その下が**テンプレート**で、HTMLと動的な値を組み合わせて出力を作ります。練習用Astroプロジェクトの次の場所に置き、開発サーバーの `/syntax/` を開きます。練習用プロジェクトの作り方はChapter 11にあります。

<!-- sample: src/pages/syntax.astro -->
```astro
---
const title = 'Astro構文の練習';
const topics = ['フロントマター', 'テンプレート'];
const showTopics = topics.length > 0;
---
<!doctype html>
<html lang="ja">
  <head>
    <meta charset="utf-8" />
    <title>{title}</title>
  </head>
  <body>
    <main>
      <h1>{title}</h1>
      {showTopics && (
        <ul>{topics.map((topic) => <li>{topic}</li>)}</ul>
      )}
    </main>
  </body>
</html>
```

- `---` 内で変数を計算し、テンプレートの `{title}` が値を表示します。入力された文字列は通常の式展開ではエスケープされるので、文字列に `<` があってもHTMLタグとして挿入されません。
- `&&` の条件が真のときだけリストを生成します。`map()` は配列を `<li>` の並びへ変換します。静的HTMLを作る処理なので、Reactのクライアント再描画用の `key` はここで必要ありません。
- Astroのページではフロントマターがサーバー側で評価されます。このサイトの公開用ビルドではビルド時です。ページ上で変数を変えて表示を更新するには、ブラウザー用の `<script>` や対話的なコンポーネントを設けます。
- `<html>` はページや共通レイアウトで使います。カードや小見出しにはページの外枠を含めず、その部品のマークアップだけを返します。

## 現行コードを読む

[SectionHeading.astro](../../../src/components/common/SectionHeading.astro) は `Astro.props` から見出しの設定を受け取ります。**Props**は親から子へ渡す入力値です。親の `<SectionHeading label="01 / Projects" title="Selected Works" italic />` を起点に、子のProps型、値の分解、テンプレートで値が入る箇所を順にたどります。

<!-- sample: src/components/ExampleHeading.astro -->
```astro
---
interface Props {
  title: string;
  label?: string;
}
const { title, label } = Astro.props;
---
<header>
  {label && <p>{label}</p>}
  <h2>{title}</h2>
</header>
```

これは構文に絞った例です。実際の見出しにはクラスとイタリックの判定が加わります。コンポーネントとして試す場合は `src/components/ExampleHeading.astro` に置き、`src/pages/syntax.astro` のフロントマターからimportし、`<ExampleHeading title="Topics" />` と呼び出します。任意の `label` を渡さない場合に見出しだけが出ることを観察してください。

## ディレクティブと実行場所

**ディレクティブ**は、Astroがコンパイル時に意味を解釈する特殊な記法です。たとえば `class:list` は文字列・配列・条件付きクラスから最終的な `class` を作ります。ブラウザーが `class:list` を理解しているわけではありません。

```astro
<article class:list={['card', { feature: true }]}>作品</article>
```

`set:html` は文字列をHTMLとして挿入する特別な用途です。信頼できない文字列に使うと通常のエスケープを経ずにHTMLが入るため、単なるテキスト表示なら `{value}` を使います。フレームワークコンポーネントを対話可能にする `client:*` はChapter 09で扱います。

この書き方は、公開用のHTMLをテンプレート化したいときに便利です。文章1枚だけなら手書きHTMLでも十分です。カードやナビを複数ページで共有したくなったら、まず入力と出力が分かる小さなコンポーネントにします。

## 理解度確認・実践ミッション

- **目的** — 任意Propsがある見出しを、値あり・値なしの両方で扱う。
- **対象ファイル** — 練習用 `src/pages/syntax.astro` と自分で作る見出しコンポーネント。
- **ヒント** — 章内の例とは異なる補足文を追加し、Props型と条件式を切り分ける。
- **達成条件** — 補足文を渡した場合だけ表示され、ビルド後のHTMLで補足文の有無を確認できる。

## 公式資料

- [Astro Components](https://docs.astro.build/en/basics/astro-components/)
- [Template Syntax](https://docs.astro.build/en/reference/astro-syntax/)
- [Template Directives](https://docs.astro.build/en/reference/directives-reference/)

---

[← Chapter 00](00-overview.md) · [目次へ戻る](README.md) · [Chapter 02 →](02-components.md)
