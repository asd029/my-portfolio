import React from "react";

const skills = [
  { name: "HTML / CSS", level: "基本的なWebページのコーディングが可能" },
  { name: "JavaScript / TypeScript", level: "基本的なWebページのコーディングが可能" },
  { name: "PHP / Laravel", level: "基本的なWebページのコーディングが可能" },
  { name: "SQL", level: "データベースの基本操作、データの抽出・集計" },
  { name: "Git / GitHub", level: "基本的なバージョン管理操作" },
　{ name: "Docker", level: "基本的な操作" },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="flex flex-col items-center text-center">
      <h2 className="text-3xl font-bold text-center mb-12">Skills</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-gray-50 shadow-md rounded-xl p-6 hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-indigo-600 mb-2">
              {skill.name}
            </h3>
            <p className="text-gray-700 text-sm">{skill.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
