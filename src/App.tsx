import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Skills from "@/pages/Skills";
import Contact from "@/pages/Contact";
import Experience from "@/pages/Experience";

const App: React.FC = () => {
  return (
    <div className="font-sans text-gray-900 flex flex-col min-h-screen">
      <Header />

      <main className="flex justify-center flex-grow">
        <div className="w-full max-w-3xl px-4 py-20 space-y-32">
          <Home />
          <About />
          <Experience />
          <Skills />
          <Contact />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
