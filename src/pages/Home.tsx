import React from "react";
import iconImg from "@/assets/images/icon.jpg";

const Home: React.FC = () => {
  return (
    <section
      id="home"
      className="flex flex-col items-center text-center"
    >
      <h2 className="text-4xl font-bold mb-10">Welcome!</h2>

      <div className="flex flex-col md:flex-row items-center md:space-x-8">
        <img
          src={iconImg}
          alt="Nashi Icon"
          className="w-40 h-40 rounded-full shadow-lg object-cover"
        />

        <div className="text-lg leading-relaxed text-gray-700">
          <h2 className="text-2xl font-semibold mb-3">初めまして、淺田幸哉です。</h2>
          <p>
            ポートフォリオをご覧いただきありがとうございます。
            <br />
            現在は株式会社ウェムでプログラマーとして在職中です。
            <br />
            よろしくお願いします。
          </p>
        </div>
      </div>
    </section>
  );
};

export default Home;
