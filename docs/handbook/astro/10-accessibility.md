# Chapter 10｜アクセシビリティ

## 学習目標

操作できる要素と読むだけの要素を区別し、キーボードでナビゲーションを往復する。HTML・ARIA・CSS・JavaScriptの役割を結び付け、見た目の検証と操作の検証を行う。

## HTMLの意味と状態

リンクは行き先へ移動し、ボタンはその場で処理を起こします。このサイトの `View Project` は内部URLへ移るのでリンク、メニューボタンは開閉するのでボタン、`GitHub（準備中）` は操作がないため `span` です。無効なリンクを見た目だけ薄くする方法では、Tab順や支援技術への意味が変わらない場合があります。操作がないなら最初から操作可能な要素を出さない設計が単純です。

[BaseLayout.astro](../../../src/layouts/BaseLayout.astro) では最初に本文へのリンクを置き、`#main` を参照します。`tabindex="-1"` は対象を通常のTab順へ加えず、リンク移動や `focus()` でフォーカスを受けられるようにする値です。`aria-current="location"` は、同じナビの中で今の位置を伝えます。ARIAの属性を付けただけではスクロールやフォーカスは動かないため、HTMLの既定動作やJSの処理と組み合わせます。

## 最小のモーダルを操作する

練習用 `src/pages/dialog-demo.astro` に置きます。ネイティブの `dialog` は、`showModal()` で開いたときにページの残りを対話対象から外し、Escapeで閉じる標準動作を提供します。

<!-- sample: src/pages/dialog-demo.astro -->
```astro
<!doctype html>
<html lang="ja">
  <head><meta charset="utf-8" /><title>Astroの練習</title></head>
  <body>
    <main>
      <h1>モーダルの練習</h1>
      <button type="button" id="open-dialog" aria-haspopup="dialog">説明を開く</button>
      <dialog id="demo-dialog" aria-labelledby="demo-dialog-title">
        <h2 id="demo-dialog-title">操作の説明</h2>
        <p>閉じるボタンかEscapeで閉じます。</p>
        <form method="dialog">
          <button type="submit" autofocus>閉じる</button>
        </form>
      </dialog>
    </main>
    <script>
      const open = document.querySelector<HTMLButtonElement>('#open-dialog');
      const dialog = document.querySelector<HTMLDialogElement>('#demo-dialog');
      if (open && dialog) {
        open.addEventListener('click', () => dialog.showModal());
        dialog.addEventListener('close', () => open.focus());
      }
    </script>
  </body>
</html>
```

`aria-labelledby` でモーダルに見出しを関連付けます。`method="dialog"` はこのフォームでサーバー送信をせず、ダイアログを閉じるための設定です。閉じた後は元のボタンに戻します。このサンプルでは背景クリックを追加していないので、現行サイトと操作範囲が異なります。

## 現行のドロワーを読む

[SiteNavigation.astro](../../../src/components/navigation/SiteNavigation.astro) にモバイルのメニューとダイアログがあり、[drawer.ts](../../../src/scripts/drawer.ts) が開閉を担当します。メニューはJS準備まで `hidden` で、スクリプト無効のときは `noscript` 内のナビが使えます。通常の閉鎖ではトリガーに戻り、同一ページのリンクを選んで閉じる場合は対象セクションへフォーカスを移します。デスクトップ幅に切り替わった場合も開いたモーダルを閉じます。

フォーカスリングは [workspace.css](../../../src/styles/workspace.css) の `:focus-visible` にあります。マウスクリックだけではリングが出ない場合があるので、Tabで実際にフォーカスを当てます。`prefers-reduced-motion` は動きを減らしたいユーザー設定を読むメディア機能です。現行のルールは該当時にアニメーション等を止めます。設定を有効にして、開閉できることと動きが抑えられることを別々に見ます。

## 検証の進め方と代替

1. ページを開きTabを押して、スキップリンクが見えることを確認する。Enterで本文へ移る。
2. モバイル幅でメニューを開き、最初のフォーカスを確認する。Tabで閉じた領域へ出ないことを確認する。
3. Escape、閉じるボタン、背景クリックをそれぞれ試す。リンクで閉じた場合は目的の場所へフォーカスが移ることも見る。
4. Worksの準備中テキストがTab順に入らないことを確認する。Reduced Motion時も開閉を試す。

一般のReactでもネイティブのdialogは使えます。独自オーバーレイを作る場合は、背景の非操作性、フォーカス管理、Escape、役割と名前を自分で揃える範囲が増えます。小さなサイトでは標準要素を起点にするとブラウザーの機能を活かせます。キーボードの手順が通っても、コントラスト、スクリーンリーダー、実機は別の検証範囲です。

## 理解度確認・実践ミッション

- **目的** — 開閉後の操作位置を、トリガー復帰とリンクの着地で区別する。
- **対象ファイル** — `BaseLayout.astro`、`SiteNavigation.astro`、`drawer.ts`、`ProjectLinks.astro`。
- **ヒント** — DevToolsで `document.activeElement` を調べ、手順ごとに想定する要素を先に書く。
- **達成条件** — Tab・Escape・リンク選択で各期待どおりに移動し、準備中テキストに移動しないことを自分で説明できる。

## 公式資料

- [HTML Standard — The dialog element](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-dialog-element)
- [WAI-ARIA APG — Modal Dialog Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

---

[← Chapter 09](09-client-scripts.md) · [目次へ戻る](README.md) · [Chapter 11 →](11-build.md)
