# Chapter 09｜クライアント側JavaScript

## 学習目標

.astroのフロントマターとブラウザー用の `<script>` の実行場所を区別する。小さな操作を標準APIで作り、フレームワークの対話コンポーネントを選ぶ条件も理解する。

## 同じファイルにある二つの実行場所

以下を練習用 `src/pages/script-demo.astro` に置き、`/script-demo/` を開きます。通常の属性なしの `<script>` はAstroの処理対象であり、TypeScriptやimportを使えます。Astroが生成するブラウザー用スクリプトで、クリックの後に初めて数字が変わります。

<!-- sample: src/pages/script-demo.astro -->
```astro
---
const initialCount = 0;
---
<!doctype html>
<html lang="ja">
  <head><meta charset="utf-8" /><title>Astroの練習</title></head>
  <body>
    <main>
      <h1>クリックの練習</h1>
      <button id="demo-increment" type="button">カウントする</button>
      <output id="demo-count">{initialCount}</output>
    </main>
    <script>
      const button = document.querySelector<HTMLButtonElement>('#demo-increment');
      const output = document.querySelector<HTMLOutputElement>('#demo-count');
      if (button && output) {
        let count = Number(output.textContent);
        button.addEventListener('click', () => {
          count += 1;
          output.textContent = String(count);
        });
      }
    </script>
  </body>
</html>
```

`initialCount` はフロントマターで決めた初期値です。その変数が直接ブラウザーのスコープへ渡る仕組みはありません。例ではHTMLの `output` に初期値を描画し、ブラウザー側がその値を読みます。複数の初期設定を渡す場面では `data-*` 属性も使えます。公開HTMLに埋め込むデータは誰でも読めるので、秘密値を渡しません。

処理済みのスクリプトは同じコンポーネントが1ページに複数ある場合に重複排除されます。上の例を複数インスタンス化するならIDの重複を避け、対象の全件にイベントを付けるか、カスタム要素のインスタンスごとに処理します。`is:inline` は処理せず出力する指示です。サンプルのようなブラウザー用TypeScriptをそのまま実行できる機能ではありません。

## 現行コードを読む

[SiteNavigation.astro](../../../src/components/navigation/SiteNavigation.astro) の末尾に処理済みの `<script>` があり、`drawer.ts` と `current-location.ts` を読みます。[drawer.ts](../../../src/scripts/drawer.ts) はDOMからボタンとダイアログを取得し、存在した場合に操作を登録します。`showModal()` は標準のモーダル表示APIです。クリック時に開き、初期フォーカスを閉じるボタンに置きます。開閉・背景クリック・リンク選択の挙動はChapter 10で確認します。

[current-location.ts](../../../src/scripts/current-location.ts) は `[data-home-nav]` のリンクから対象セクションのIDを得ます。PCとSPのリンクが同じセクションを指すため、`Set` で重複を除きます。スクロール、リサイズ、ハッシュ変更などで再判定し、`requestAnimationFrame()` は一フレーム内の更新をまとめます。判定結果は `aria-current="location"` へ反映されます。現行はトップの現在地を対象にしており、過去の詳細ページ用の目次処理はありません。

## IslandsとHydration

**Island**は、ページの一部だけを独立した対話部品として動かす考え方です。**Hydration**は、既にレンダリングされたUIにブラウザー側のフレームワークがイベントや状態管理を接続する処理です。Reactの `useState` で動く部品をAstroに組み込むなら、練習用プロジェクトでReact統合を設定し、Astroから `client:load` などで動かす時点を指定します。

以下は**現行サイトにない発展例**です。練習用のAstroで `npx astro add react` を使い、統合内容を確認してから作成します。`astro.config.mjs` の `integrations` にReact統合が入り、TypeScriptでは `jsx: "react-jsx"` と `jsxImportSource: "react"` を使用します。

`src/components/ReactCounter.tsx`

<!-- sample: src/components/ReactCounter.tsx -->
```tsx
import { useState } from 'react';

export default function ReactCounter() {
  const [count, setCount] = useState(0);
  return (
    <button type="button" onClick={() => setCount((value) => value + 1)}>
      {count}回
    </button>
  );
}
```

`src/pages/island-demo.astro`（`/island-demo/`）

<!-- sample: src/pages/island-demo.astro -->
```astro
---
import ReactCounter from '../components/ReactCounter';
---
<!doctype html>
<html lang="ja">
  <head><meta charset="utf-8" /><title>Astroの練習</title></head>
  <body>
    <main>
      <h1>Islandの練習</h1>
      <ReactCounter client:load />
    </main>
  </body>
</html>
```

`client:load` はページのロードに合わせて対話を必要とする部品向けです。`client:idle` や `client:visible` もあり、初回の操作準備や画面に入るタイミングから選びます。ここで `client:load` を外すと、初期HTMLは見えてもこのReact部品のクリック更新は働きません。Astroコンポーネント自体にこのディレクティブを付けてHydrationするわけではありません。複雑なフォームで複数の状態が関係するならIslandのメリットが出ます。現行のドロワー程度ならブラウザー標準のAPIで実装範囲を小さく保てます。

## 理解度確認・実践ミッション

- **目的** — 初期HTMLと閲覧中の状態を観察し、必要なJavaScriptを判断する。
- **対象ファイル** — 練習用 `script-demo.astro`、現行の `SiteNavigation.astro` と `drawer.ts`。
- **ヒント** — JavaScript有効・無効で比べる。Elementsの現在のDOMと、ページの元HTMLを区別する。
- **達成条件** — 初期表示とクリック後の表示がどこで作られるか説明し、別の小さな操作に標準APIかIslandかを選べる。

## 公式資料

- [Scripts and Event Handling](https://docs.astro.build/en/guides/client-side-scripts/)
- [Islands Architecture](https://docs.astro.build/en/concepts/islands/)
- [Astro React integration](https://docs.astro.build/en/guides/integrations-guide/react/)
- [Client Directives](https://docs.astro.build/en/reference/directives-reference/#client-directives)

---

[← Chapter 08](08-responsive.md) · [目次へ戻る](README.md) · [Chapter 10 →](10-accessibility.md)
