// src/pages/Home.jsx
import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6">
      
      {/* Header and Title */}
      <header className="text-center mb-12 max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-indigo-500">
          React & Tailwind Demo Showcase 🚀
        </h1>
        <p className="text-xl text-gray-400">
          A collection of modern, responsive, and component-driven frontends built with React and Tailwind CSS.
        </p>
      </header>

      {/* Demo Cards Section */}
      <div className="grid gap-8 w-full max-w-5xl sm:grid-cols-2 lg:grid-cols-3">
        
        {/* 1. SaaS Landing Page Demo */}
        <a 
          href="/saas" 
          className="group block p-6 bg-gray-800 rounded-xl shadow-2xl transition duration-300 transform hover:scale-[1.03] hover:ring-4 hover:ring-indigo-500/50"
        >
          <div className="text-4xl mb-4">✨</div>
          <h2 className="text-2xl font-bold mb-2 text-indigo-400">SaaS Landing Page</h2>
          <p className="text-gray-400 mb-4">
            A high-conversion landing page featuring a Hero, Features, and Pricing section. (Theme: SaaSly)
          </p>
          <span className="text-indigo-300 font-semibold flex items-center">
            View Demo →
          </span>
        </a>

        {/* 2. NFT Minting Dapp Demo */}
        <a 
          href="/nft" 
          className="group block p-6 bg-gray-800 rounded-xl shadow-2xl transition duration-300 transform hover:scale-[1.03] hover:ring-4 hover:ring-purple-500/50"
        >
          <div className="text-4xl mb-4">🔮</div>
          <h2 className="text-2xl font-bold mb-2 text-purple-400">NFT Minting Interface</h2>
          <p className="text-gray-400 mb-4">
            A functional UI component for connecting a wallet, selecting quantity, and viewing supply stats. (Theme: CrystalNFT)
          </p>
          <span className="text-purple-300 font-semibold flex items-center">
            View Demo →
          </span>
        </a>

        {/* 3. Placeholder / Business Demo (Original Link) */}
        <a 
          href="/business" 
          className="group block p-6 bg-gray-800 rounded-xl shadow-2xl transition duration-300 transform hover:scale-[1.03] hover:ring-4 hover:ring-teal-500/50"
        >
          <div className="text-4xl mb-4">🏢</div>
          <h2 className="text-2xl font-bold mb-2 text-teal-400">Standard Business Site</h2>
          <p className="text-gray-400 mb-4">
            A template for a traditional corporate or small business website.
          </p>
          <span className="text-teal-300 font-semibold flex items-center">
            View Demo →
          </span>
        </a>
      </div>
      
      {/* Footer */}
      <footer className="mt-16 text-sm text-gray-500">
        Portfolio by Daniel Moses | Frontend Development Showcase
      </footer>
    </div>
  );
}