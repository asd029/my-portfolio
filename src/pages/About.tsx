import React from "react";

const About: React.FC = () => {
  const timeline = [
    { year: "1994年6月", title: "誕生", description: "北海道小樽市で生まれる。" },
    { year: "2017年3月", title: "公立はこだて未来大学 卒業", description: "システム情報科学部情報アーキテクチャ学科" },
    { year: "2022年6月", title: "Break’s株式会社 入社", description: "様々な案件でバックエンド / フロントエンドを担当" },
    { year: "2025年1月", title: "株式会社ウェム 入社", description: "Java / TypeScript・Reactのリプレイス案件にアサインされる" },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <h2 className="text-4xl font-bold text-center mb-16">About Me</h2>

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

export default About;
