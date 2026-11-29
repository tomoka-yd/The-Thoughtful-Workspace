# Chapter 07｜CSSアーキテクチャ

## 学習目標

同じ要素に複数のルールが効くとき、どの宣言が勝つかをDevToolsで説明する。グローバルCSS、共有トークン、Scoped CSSの置き場所を判断する。

## レイヤーはカスケードの一部

**カスケード**は、競合するCSS宣言のどれを使うか決める仕組みです。通常の作者CSS同士では、レイヤー、セレクターの詳細度、ソース内の順序が結果に関わります。先にレイヤーの優先関係を見て、同じ優先順位内で詳細度や順序を調べます。通常宣言ではレイヤー外の宣言がレイヤー内より優先し、レイヤー間の `!important` の優先関係は通常宣言と逆になります。

[global.css](../../../src/styles/global.css) の冒頭を読みます。

```css
@layer reset, tokens, typography, workspace;
@import './reset.css' layer(reset);
@import './tokens.css' layer(tokens);
@import './typography.css' layer(typography);
@import './workspace.css' layer(workspace);
@import './project-detail.css' layer(workspace);
```

BaseLayoutがこの入口を読みます。`workspace.css` と `project-detail.css` は同じレイヤーです。詳細カバーは共有の `.art` と固有の `.project-cover` を持ち、同じ詳細度の縦横比指定では後に読み込む方が効きます。CSSを別ファイルにするだけでも、順序を変えると表示が変わり得ます。

`tokens.css` のCSS Custom Propertiesは、色・書体・余白などの設計値を名前で参照する仕組みです。たとえば `var(--rule)` は区切り線の色を使います。値を共有する理由があると、意図のある変更をまとめて反映できます。一箇所の調整値まで無理に共有すると、どこが影響を受けるか分かりにくくなります。

## Scoped CSSの最小例

**Scoped CSS**は、.astro内の通常の `<style>` を、そのコンポーネントの出力に適用するAstroの仕組みです。既定ではビルドがセレクターとHTMLへ対応するスコープ属性を付けます。練習用 `/scope-demo/` で、同名のクラスでも表示が区別されることを確認します。

<!-- sample: src/components/ScopeNote.astro -->
```astro
<p class="note">コンポーネント内のメモ</p>
<style>
  .note { color: #53684c; font-weight: 700; }
</style>
```

<!-- sample: src/pages/scope-demo.astro -->
```astro
---
import ScopeNote from '../components/ScopeNote.astro';
---
<!doctype html>
<html lang="ja">
  <head><meta charset="utf-8" /><title>Astroの練習</title></head>
  <body>
    <main>
      <p class="note">ページ側のメモ</p>
      <ScopeNote />
    </main>
  </body>
</html>
```

現行では [About.astro](../../../src/components/sections/About.astro) の `.experience` や [ProjectCard.astro](../../../src/components/works/ProjectCard.astro) の `.card-copy` がこの方法を使います。レイアウト側のslotに渡されたMarkdownの見出しや、子コンポーネントが生成した要素に親のScoped CSSをそのまま適用できるとは限りません。現行は `.project-prose` 以下をグローバルCSSで指定し、影響範囲を詳細本文に限定しています。必要な場合はAstroの `:global()` によりセレクターの一部をスコープ外として扱う方法もあります。

ReactプロジェクトでCSS Modulesを使うとクラス名をモジュールへ閉じ込められます。AstroのScoped CSSはコンポーネントのマークアップとセレクターに仕組みが働きます。双方とも意図しない適用を減らせますが、生成されるHTMLと優先順位は同じとは限りません。

## 維持しやすい置き場所

| 変更したいこと | 第一候補 | 確認点 |
|---|---|---|
| 全体の色の基準 | `tokens.css` | 同じ変数を使う別箇所も意図どおりか |
| 詳細本文の見出し | `project-detail.css` | Markdownの要素に届くか、レイヤー順は合うか |
| About固有の補足文 | AboutのScoped CSS | 生成されたスコープと詳細度 |
| 複数部品が使う画像枠 | `workspace.css` | カードや詳細の別指定との競合 |

この判断は一般の製品紹介サイトやブログにも使えます。機能ごとにファイルを増やす前に、変更がどの範囲に波及するか確認します。

## 理解度確認・実践ミッション

- **目的** — `aspect-ratio` の勝者をComputed Stylesから説明する。
- **対象ファイル** — `global.css`、`workspace.css`、`project-detail.css`、練習コピーの詳細ページ。
- **ヒント** — ElementsのStylesで取り消し線とルールの出典を見て、スマホとPCで照合する。
- **達成条件** — 共有と詳細のどちらが勝つか、レイヤー・詳細度・順序を使って説明できる。

## 公式資料

- [Astro Styles and CSS](https://docs.astro.build/en/guides/styling/)
- [CSS Cascading and Inheritance Level 5](https://www.w3.org/TR/css-cascade-5/)

---

[← Chapter 06](06-typescript.md) · [目次へ戻る](README.md) · [Chapter 08 →](08-responsive.md)
