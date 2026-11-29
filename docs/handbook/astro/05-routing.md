# Chapter 05｜ルーティングとSSG

## 学習目標

ファイルからURLを予測し、静的な動的ルートの生成条件を自分で書けるようになる。URLが生成されないときに、コンテンツ・条件・出力のどこを調べるか判断する。

## ファイルがURLになる

**ファイルベースルーティング**は、`src/pages/` 内のファイル名と位置からURLを作る規約です。`index.astro` はその階層の入口です。`src/pages/notes/index.astro` は `/notes/`、`src/pages/notes/about.astro` は `/notes/about/` になります。末尾スラッシュの扱いは設定にも依存します。

`[slug].astro` の角括弧は可変のURL部分を表します。**slug**はパス上の短い識別子です。SSGでは `getStaticPaths()` が、ビルド時に用意すべきURLと、そのページに渡すデータを返します。

## 最小例｜ノートの詳細

Chapter 04のコレクションがある練習用プロジェクトに置きます。`detail: true` の `first.md` から `/notes/first/` が生成されます。

<!-- sample: src/pages/notes/[slug].astro -->
```astro
---
import { getCollection, render } from 'astro:content';
import type { GetStaticPaths, InferGetStaticPropsType } from 'astro';

export const getStaticPaths = (async () => {
  const notes = await getCollection('notes', ({ data }) => data.detail);
  return notes.map((note) => ({
    params: { slug: note.id },
    props: { note },
  }));
}) satisfies GetStaticPaths;

const { note } = Astro.props as InferGetStaticPropsType<typeof getStaticPaths>;
const { Content } = await render(note);
---
<!doctype html>
<html lang="ja">
  <head><meta charset="utf-8" /><title>Astroの練習</title></head>
  <body>
    <main>
      <h1>{note.data.title}</h1>
      <Content />
      <p><a href="/notes/">一覧に戻る</a></p>
    </main>
  </body>
</html>
```

1. `getStaticPaths()` はルートの候補を列挙します。関数は独立したスコープで評価されるため、必要な値はimportするか関数内で作ります。
2. `params.slug` は `[slug]` のURL部分に入り、`props.note` はそのページの `Astro.props` に入ります。
3. `satisfies GetStaticPaths` は返り値の形を検査しつつ、具体的な型の推論を保ちます。`InferGetStaticPropsType` はその返り値からProps型を取り出します。
4. `render(note)` はMarkdownから描画用の `Content` を用意します。`<Content />` がテンプレートに本文を差し込みます。ブラウザーがMarkdownをその場で変換する必要はありません。

`detail: false` にすると、一覧には残り、詳細パスは列挙されなくなります。一覧に詳細リンクを足す場合、そのリンクも同じ条件で出す必要があります。

## 現行の一覧と詳細

[トップのルート](../../../src/pages/index.astro) は作品を全件読みます。[詳細のルート](../../../src/pages/works/%5Bslug%5D.astro) の `getStaticPaths()` は `data.detail === 'project-detail'` の作品だけを対象とし、[ProjectLinks](../../../src/components/works/ProjectLinks.astro) も同じ値を見てカード内の詳細リンクを作ります。したがって3件のカードと1件の詳細が成立します。現在の本番出力の入口は `dist/index.html` と `dist/works/labflow/index.html` です。

固定の詳細ページ1枚なら `works/labflow.astro` でも実現できます。今後同じレイアウトで別作品を増やすなら、データでパスを選ぶ方法が重複を減らします。Next.jsでもファイル規約や静的パラメーター生成の考え方がありますが、関数名・入力形・レンダリング設定は各フレームワークで異なります。リクエストごとに変わる内容がある場合はAstroのオンデマンド方式と配信環境を検討します。

## 理解度確認・実践ミッション

- **目的** — 一覧に出る条件とURLを生成する条件を接続する。
- **対象ファイル** — 練習用の `notes/index.astro`、`notes/[slug].astro`、2件目のMarkdown。
- **ヒント** — 静的パスを絞る条件と一覧のリンク条件を対応させ、開発サーバーに加えて `dist/` も見る。
- **達成条件** — 詳細があるものだけ一覧から遷移でき、存在しないURLへのカードリンクが出ない。

## 公式資料

- [Routing](https://docs.astro.build/en/guides/routing/)
- [Routing Reference](https://docs.astro.build/en/reference/routing-reference/)
- [Content Collectionsのレンダリング](https://docs.astro.build/en/guides/content-collections/)

---

[← Chapter 04](04-collections.md) · [目次へ戻る](README.md) · [Chapter 06 →](06-typescript.md)
