---
title: Personal Website
summary: 研究経験と開発活動を伝える個人ポートフォリオサイト。生成AIを活用した新しい開発手法の実践にも取り組みました。
order: 3
detail: project-detail
category: Website
type: 個人サイト
status: 初期実装
role: 制作方針・掲載内容の決定、UI調整、部分的なコード修正、動作確認
roleItems:
  - 制作方針・掲載内容の決定
  - UI調整
  - 部分的なコード修正
  - 動作確認
developmentMethod: 生成AIを主体とした開発
stack: [Astro, TypeScript, Modern CSS, GitHub Actions]
cover: ../../assets/personal-website-device.svg
coverAlt: 公開サイトのトップページをPCとスマートフォンで表示したモックアップ
github: https://github.com/tomoka-yd/The-Thoughtful-Workspace
---

## Overview

<p class="project-section-subtitle" lang="ja">開発概要</p>

研究経験と開発への取り組みを伝えるために制作した個人ポートフォリオサイトです。

生成AIの普及によってソフトウェア開発の手法が変化する中、新しい開発スタイルへの理解を深めるため、生成AIを積極的に活用しました。

AIによる設計・実装の効率化に加え、生成されたコードの理解、修正、品質の確認にも取り組み、公開までの一連の開発工程を経験しました。

## Features

<p class="project-section-subtitle" lang="ja">主な特徴</p>

<dl class="project-features">
  <div>
    <dt>コンテンツ管理</dt>
    <dd>Content Collections と Markdown による作品管理</dd>
  </div>
  <div>
    <dt>レスポンシブ設計</dt>
    <dd>コンテナクエリを活用したレイアウト</dd>
  </div>
  <div>
    <dt>アクセシビリティ</dt>
    <dd>キーボード操作・dialog・フォーカス管理</dd>
  </div>
  <div>
    <dt>公開・運用</dt>
    <dd>GitHub Actions による自動チェック・ビルド・デプロイ</dd>
  </div>
  <div>
    <dt>拡張性</dt>
    <dd>共通レイアウトによる作品詳細ページの追加</dd>
  </div>
</dl>

## Technical Highlights

<p class="project-section-subtitle" lang="ja">技術と設計の工夫</p>

### <span class="project-heading-number">01.</span> 技術選定

作品情報を Markdown で管理し、静的な HTML として公開できる構成にするために Astro を採用しました。Content Collections で作品情報を検証し、一覧と詳細ページで同じデータを使います。ブラウザ側の JavaScript は、ドロワーとナビゲーションの現在地表示など、操作に必要な箇所に使っています。

### <span class="project-heading-number">02.</span> AI を活用した開発フロー

複数の AI の設計案を比較し、指示書を相互レビューしたうえで採用する案を決めました。Codex に実装を依頼する際は、作業範囲や検証方法などの共通ルールを AGENTS.md で管理しました。

<ol class="project-steps" role="list">
  <li>
    <strong>自身</strong>
    <p>制作目的・要望・方針を整理する</p>
  </li>
  <li>
    <strong>ChatGPT／MUSE</strong>
    <p>ChatGPT に設計・技術を相談し、MUSE で設計案・指示書を作る</p>
  </li>
  <li>
    <strong>相互レビュー</strong>
    <p>設計案と指示書を見直す</p>
  </li>
  <li>
    <strong>自身</strong>
    <p>内容を確認し、採用する案を決める</p>
  </li>
  <li>
    <strong>Codex</strong>
    <p>実装・コードレビュー・技術検証を行う</p>
  </li>
  <li>
    <strong>自身と AI</strong>
    <p>コードの理解・修正・表示確認・改善を進める</p>
  </li>
  <li>
    <strong>Git／GitHub Actions</strong>
    <p>変更を管理し、自動検証と公開を行う</p>
  </li>
</ol>

#### 本人とAIの担当範囲

<div class="project-responsibilities">
  <section class="project-responsibility">
    <h5>自身の担当</h5>
    <ul>
      <li>制作目的・方向性の決定</li>
      <li>デザイン・文章の採用判断</li>
      <li>要望の提示・指示内容の確認</li>
      <li>一部の CSS・UI の修正</li>
      <li>Git 操作・変更管理</li>
      <li>表示確認・公開操作</li>
    </ul>
  </section>
  <section class="project-responsibility project-responsibility--support">
    <h5>AI の主な担当</h5>
    <ul>
      <li>デザイン案・構成案の生成</li>
      <li>プロトタイプの制作</li>
      <li>開発指示書の作成・レビュー</li>
      <li>Astro の実装・リファクタリング</li>
      <li>技術調査・自動検証</li>
      <li>CI/CD の設定支援</li>
    </ul>
  </section>
</div>

初回公開は、ChatGPT に手順を教えてもらいながら、自分で操作しました。

### <span class="project-heading-number">03.</span> コードの理解と改善

About のレイアウトを例に、変更前は広いコンテナで画像を左、自己紹介と強みの一覧を右に配置していました。変更後は、自己紹介と一覧を縦に並べ、広いコンテナでは強みの一覧を3列にしています。以下は配置に関わる CSS の抜粋です。

<p class="project-code-label"><strong><span lang="en">BEFORE</span> — 変更前</strong></p>

```css
@container about
  (inline-size >= 56rem) {
  .about {
    grid-template-areas:
      "image intro"
      "image strengths";
  }
}
```

<p class="project-code-label"><strong><span lang="en">AFTER</span> — 変更後</strong></p>

```css
.about {
  grid-template-columns:
    minmax(0, 1fr);
}

@container about
  (width >= 60rem) {
  .rows {
    grid-template-columns:
      minmax(0, 0.8fr)
      minmax(0, 1fr)
      minmax(0, 1fr);
  }
}
```

### <span class="project-heading-number">04.</span> 開発管理と公開

Git でブランチごとに変更を管理し、設計判断と実装・検証の履歴を開発記録に残しています。main ブランチへの push をきっかけに、GitHub Actions が型チェックとビルドを実行し、成功した成果物を GitHub Pages に公開します。
