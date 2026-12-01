---
title: Personal Website
summary: 研究経験と開発活動を伝える個人ポートフォリオサイト。生成AIを活用した新しい開発手法の実践にも取り組みました。
order: 3
category: Website
type: 個人サイト
status: 初期実装
role: 制作方針・掲載内容の決定、UI調整、部分的なコード修正、動作確認
developmentMethod: 生成AIを主体とした開発
stack: [Astro, TypeScript, Modern CSS, GitHub Actions]
cover: ../../assets/personal-website-device.svg
coverAlt: 公開サイトのトップページをPCとスマートフォンで表示したモックアップ
github: https://github.com/tomoka-yd/The-Thoughtful-Workspace
---

## Background

研究経験で身につけた課題発見、情報整理、業務改善の力を、作品と開発の過程を通じて伝えるためのサイトです。

## Design

Workのプロトタイプをもとに、左サイドナビゲーションと編集文書を意識した文字組みを採用しました。スマートフォンでは上部ヘッダーと右ドロワーに切り替わります。

## Implementation

作品情報と本文は Markdown で管理し、Astro の Content Collections で検証・取得します。作品のカードと詳細ページで共通データを使用し、ビルド時にHTMLを生成します。

## Development Process

- **本人の担当** — 制作目的、掲載方針、デザインの確認。
- **AI支援** — Workでのプロトタイプ制作と、CodexでのAstro移植・引き継ぎ資料の作成。

## Roadmap

公開する作品画像と連絡先を確定し、作品の追加や開発状況の表示を学習課題として進めます。
