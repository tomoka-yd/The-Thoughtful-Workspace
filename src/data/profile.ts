export const profile = {
  name: "Tomoka Takahashi",
  siteName: "The Thoughtful Workspace",
  role: "DEVELOPER",
  statement: ["情報を整理して、", "使いやすい仕組みにする。"],
  introduction:
    "研究現場で培った課題発見力と業務改善の経験を活かし、ソフトウェア開発に取り組んでいます。",
  about1:
    "大学の研究室で働き、通算6年になります。細胞培養や化合物のスクリーニングといった実験業務に加え、研究環境や作業手順の改善にも取り組んできました。",
  about2:
    "Excelを活用した約150品目の試薬・備品の在庫管理体制を整備。実験データの入力から計算・グラフ作成までを自動化するフォーマットも作成し、約4年間、実際の業務に合わせて改良を重ねてきました。",
  reason:
    "自分で考えたものを形にし、実際に使いながら改善を重ねていく。その過程が楽しく、プログラミングを学び始めました。",
  webExperience1:
    "Web制作では、WordPressを使用した実務テストに合格し、有償のLP制作トライアルを経験しました。",
  webExperience2:
    "現在はReact・TypeScriptを用いて、研究現場での経験をもとに実験管理アプリ「LabFlow」を開発しています。",
  strengths: [
    { icon: "search", title: "課題発見", description: "実験環境や作業手順の改善" },
    {
      icon: "skills",
      title: "情報整理",
      description: "Excelを活用した約150種類の試薬・備品の在庫管理",
    },
    { icon: "links", title: "業務改善", description: "実験データの解析・グラフ作成の効率化" },
  ],
} as const;
