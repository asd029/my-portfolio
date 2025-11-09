import React from "react";

const Experience: React.FC = () => {
  const timeline = [
    { year: "2022年6月~2023年5月", title: "学校管理システムの開発・保守", description: "主に学校システムの既存改修を担当し、既存ソースのリファクタリング、追加機能の設計・開発を行う。（PHP/jQuery）" },
    { year: "2023年6月~2024年3月", title: "BIツールの導入支援", description: "常駐先企業が開発したBIツールの導入支援を行う。" },
    { year: "2024年4月~2024年8月", title: "求人企業、紹介会社が利用する求人webアプリの開発・保守", description: "バックエンドの実装・テストを行う。（Laravel）" },
    { year: "2024年9月~2024年12月", title: "子ども・子育て家庭の孤独孤立を予防、解消するための相談システムの開発・保守", description: "フロントエンド・バックエンドの実装・テストを行う。（Laravel/Next.js）"},
    { year: "2025年2月~", title: "施工管理システムのBizBrowserからWebへのリプレイス開発", description: "フロントエンド・バックエンドの実装・テストを行う。（Java/TypeScript・React）"},
  ];

  return (
    <section id="experience" className="py-20 bg-white">
      <h2 className="text-4xl font-bold text-center mb-16">Experience</h2>

      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-7 top-0 w-1 bg-gray-300 h-full"></div>

        <div className="space-y-12">
          {timeline.map((item, index) => (
            <div key={index} className="relative flex items-start">
              <div className="absolute left-6 w-4 h-4 bg-indigo-500 rounded-full border-2 border-white shadow top-1.5 transform -translate-x-1/7"></div>

              <div className="timeline-content ml-12">
                <span className="text-indigo-600 font-semibold text-lg">{item.year}</span>
                <h3 className="text-2xl font-bold mt-1">{item.title}</h3>
                <p className="text-gray-700 mt-1">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
