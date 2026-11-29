# Chapter 02｜コンポーネント設計

## 学習目標

作品一覧を読み、どのコンポーネントがデータを取得し、どこで繰り返し、何を分けているか説明できるようになる。自分で小さな一覧を作るときに、分ける理由を判断できるようになる。

## 一覧と1件の責務を分ける

ページは取得・並べ替え・ページ全体の構成を担当します。一覧は「何件あっても並べる」ことを、カードは「1件をどう表示するか」を担当します。UIでいう責務とは、その部品が引き受ける判断の範囲です。単独ファイルの行数より、変更理由が同じかどうかが分割の目安になります。

次は小さな練習例です。ページがデータを持ち、子が表示します。

<!-- sample: src/components/MiniCard.astro -->
```astro
---
interface Props { title: string; tags: string[] }
const { title, tags } = Astro.props;
---
<article>
  <h2>{title}</h2>
  <ul>{tags.map((tag) => <li>{tag}</li>)}</ul>
</article>
```

<!-- sample: src/pages/cards.astro -->
```astro
---
import MiniCard from '../components/MiniCard.astro';
const entries = [
  { title: '描画の練習', tags: ['Astro', 'CSS'] },
  { title: '型の練習', tags: ['TypeScript'] },
];
---
<!doctype html>
<html lang="ja">
  <head><meta charset="utf-8" /><title>Astroの練習</title></head>
  <body>
    <main>
      <h1>練習一覧</h1>
      {entries.map((entry) => <MiniCard title={entry.title} tags={entry.tags} />)}
    </main>
  </body>
</html>
```

`/cards/` を開くとカードが2件出ます。型に合わない値を渡すとチェックで検出できます。TypeScriptの型は開発時の契約であり、実行時に外部入力を検証する処理は別途必要です。

## 現行コードをたどる

[トップ](../../../src/pages/index.astro) の `getCollection('works')` が作品を取得し、`order` で並べ替えます。`<Works {works} />` は変数名とProps名が一致する短縮記法で、`<Works works={works} />` と同じ意味です。

1. [Works.astro](../../../src/components/sections/Works.astro) は `works.map((work) => <ProjectCard {work} />)` で配列をカードへ変換します。1件分のデータは `work` です。
2. [ProjectCard.astro](../../../src/components/works/ProjectCard.astro) は `work.data` からタイトル・概要・担当範囲などを取り出します。`class:list` で `featured` が真の作品だけ `feature` クラスを追加します。
3. [ProjectCover.astro](../../../src/components/works/ProjectCover.astro) は `astro:assets` の `Image` を使い、作品のカバーと必要なキャプションを出します。詳細では `detail` フラグで表示用のクラスと読み込み方法を切り替えます。
4. [TechTags.astro](../../../src/components/common/TechTags.astro) は技術名の配列をリストへ変換します。詳細でも同じ部品を使います。

作品の紹介文を変えるならMarkdown、掲載順を変えるならデータの `order`、すべてのカードのタグ表示を変えるなら `TechTags` が編集候補です。個別データの読み込みを子へ分散すると、一覧と詳細で同じ情報をどこから取ったか追いにくくなります。

```text
getCollection() → 並べ替え → Worksの配列 → ProjectCardの1件 → カバー・タグ・リンク
```

ReactでもPropsで同様に分割できますが、このAstroカードはビルドでHTMLになります。クリックによる状態更新を伴う時だけブラウザー側の仕組みを選びます。また、WordPressのテンプレートパーツでも表示の再利用はできますが、ここでは部品の入力型がコードから読めます。

## 選択肢と応用

練習例ならタイトルとタグだけを渡すと再利用範囲が明確です。現行カードは作品型に依存するので、カバーやリンクにも作品全体を渡す設計は自然です。別コレクションにも使いたい場合は、そのときに必要な入力だけへ絞る価値があります。汎用化を先回りすると、部品の分解と再組み立てが増えます。

画像は `public/` から通常の `img` で参照する方法もあります。ビルドで扱うローカル画像は `src/assets/` 側を起点にするとメタデータや処理を活かせます。SVG・ラスター画像など素材の種類で効果は異なります。代替テキストは画像の用途から判断します。

## 理解度確認・実践ミッション

- **目的** — 一覧の部品から、別ページでも使える表示を見極める。
- **対象ファイル** — 練習例のMiniCardと、別の練習ページ。
- **ヒント** — 見た目が同じ箇所について、入力だけが違うか確認する。
- **達成条件** — 同じ部品が2か所で異なるデータを表示し、片方に渡す値の変更がもう片方へ波及しない。

## 公式資料

- [Props and components](https://docs.astro.build/en/basics/astro-components/)
- [Images](https://docs.astro.build/en/guides/images/)

---

[← Chapter 01](01-syntax.md) · [目次へ戻る](README.md) · [Chapter 03 →](03-layouts.md)
