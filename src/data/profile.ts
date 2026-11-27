export const profile = {
  name: 'Tomoka Takahashi',
  siteName: 'The Thoughtful Workspace',
  role: 'DEVELOPER',
  statement: ['情報を整理して、', '使いやすい仕組みにする。'],
  introduction: '研究現場で培った課題発見力と業務改善の経験を活かし、ソフトウェア開発に取り組んでいます。',
  about: '研究職を通算6年経験し、現職は5年目です。研究業務を通じて、情報を整理し、作業を効率化する仕組みづくりに取り組んできました。現在はその経験を活かし、ソフトウェア開発を学んでいます。',
  webExperience: 'Web制作では、WordPressを使用した実務テストに合格し、有償LP制作のトライアルを経験しました。',
  strengths: [
    { icon: 'search', title: '課題発見', description: '日々の研究業務から改善点を見つける' },
    { icon: 'skills', title: '情報整理', description: '試薬・備品の在庫管理の仕組みを整備' },
    { icon: 'links', title: '業務改善', description: '実験データの計算・グラフ作成を効率化' },
  ],
} as const;
