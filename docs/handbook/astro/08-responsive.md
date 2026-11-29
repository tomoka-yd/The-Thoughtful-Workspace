# Chapter 08｜レスポンシブ設計

## 学習目標

ビューポートが広がってもコンポーネントの使える幅が狭くなる理由を説明できる。Gridの列とエリアが食い違うケースを、境界幅とComputed Stylesから診断する。

## 画面幅と内幅

**メディアクエリ**は画面幅やユーザー設定などを条件にします。**サイズコンテナクエリ**は指定した祖先コンテナの内寸を条件に、子要素のスタイルを切り替えます。このサイトのように途中からサイドバーが出る場合、画面が広くなってもメイン列が狭くなることがあります。全体のサイドバー切替は画面幅が自然ですが、カード内部に画像と本文が収まるかはカードの内幅で考えられます。

次の例を練習用 `src/pages/container-demo.astro` に置き、`/container-demo/` を開きます。コンテナを本文とは別の要素にする理由は、クエリがコンテナ自身の寸法を自分で書き換える仕組みではなく、祖先の寸法を使って子を調整するためです。

<!-- sample: src/pages/container-demo.astro -->
```astro
<!doctype html>
<html lang="ja">
  <head><meta charset="utf-8" /><title>Astroの練習</title></head>
  <body>
    <main>
      <div class="demo">
        <article class="card">
          <div class="swatch">図版領域</div>
          <p>この文章は、外枠の内幅が足りると図版の横に移動します。</p>
        </article>
      </div>
    </main>
    <style>
      .demo { container: reading / inline-size; max-inline-size: 52rem; }
      .card { display: grid; gap: 1rem; grid-template-columns: minmax(0, 1fr); }
      .swatch { background: #e9edde; padding: 1rem; }
      @container reading (inline-size >= 30rem) {
        .card { grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); }
      }
    </style>
  </body>
</html>
```

`inline-size` は横書きでは幅です。通常は1列で、30rem以上は2列になります。`fr` は空き領域の分配比率です。`minmax(0, 1fr)` の最小0は、長い内容によるトラックの押し広げを抑えられます。中身の折り返しや画像の幅も調べてください。列が縮められることだけで、テキストが必ず収まるわけではありません。

## 現行のWorksとAbout

[workspace.css](../../../src/styles/workspace.css) の `.card` は `project-card` コンテナです。現行の通常カードは画像から本文へ縦に並び、28rem以上かつ画面幅640px以上で画像比率を調整します。Featuredカードは内幅52rem以上で画像と本文を横に並べます。見た目の変更点は、古いレスポンシブ設計案より最新のCSSを優先して読みます。

Aboutは `.about-container` がコンテナで、内幅36remと56remの2境界です。基本は画像・紹介文・強みが1列、中間は画像と紹介文が横並びで強みが全幅、大きい幅は画像が2行にまたがります。`grid-template-areas` の名前は `grid-area` と対応します。図版・本文・強みの位置を決めるエリアと、実際の列幅を決めるトラックは組で読む必要があります。

以前は画面幅640px未満のルールが `.about` の列だけを1列へ戻し、コンテナクエリが定義した2列のエリアが残る領域がありました。615／616／639／640pxで画像幅に差が出た履歴です。現行ではその上書きから `.about` を外し、コンテナ側が列とエリアを決めます。画像幅が0なら、画像ファイルを差し替える前に、親グリッドの実測値・明示列・暗黙列を確認します。[学習記録](../../learning-log.md)

## 単位と検証

`rem` はルートの文字サイズに連動し、`em` は使うプロパティに応じて文字サイズとの関係を表せます。ボタン内余白を文字と一緒に拡大したいときは `em` が使えます。`clamp(最小, 推奨, 最大)` は連続的な変化を内側に収める方法です。レイアウト自体を切り替えるクエリと、寸法だけを調節する `clamp()` は用途が違います。ボーダーや固定の装飾には、必要に応じてpxも使います。

| 検証 | 何を変えるか | 見るもの |
|---|---|---|
| ビューポート | 375・768・1024・1440px、境界の前後 | サイドバー、横スクロール、画像・本文の位置 |
| コンテナ内寸 | DevToolsで親の幅を確認 | クエリの適用有無、列の幅とエリア |
| 既定フォント | ブラウザー設定を変更 | `rem` が連動し、文字がはみ出さないか |
| ページズーム | ブラウザーを200%にする | 実効ビューポートと操作のしやすさ |

Reactでresizeイベントを使う方法もありますが、描画だけの切替はCSSに任せるとブラウザーのイベント処理や再描画の管理を増やさずに済みます。複数の画面配置で同じ部品を使うショップやブログでも同じ考え方が使えます。

## 理解度確認・実践ミッション

- **目的** — 画面幅と内寸のどちらが表示を変えたか実測する。
- **対象ファイル** — `About.astro` と `workspace.css`。
- **ヒント** — 画面幅の前後を見ながら、エリアと列のComputed Stylesを同時に記録する。
- **達成条件** — 少なくとも3つの内寸で画像・紹介・強みの位置と設定値を説明でき、文字拡大時も画像幅が0にならないことを確かめる。

## 公式資料

- [CSS Containment Module Level 3](https://www.w3.org/TR/css-contain-3/)
- [CSS Grid Layout Module Level 2](https://www.w3.org/TR/css-grid-2/)
- [Responsive design](https://web.dev/learn/design/)

---

[← Chapter 07](07-css.md) · [目次へ戻る](README.md) · [Chapter 09 →](09-client-scripts.md)
