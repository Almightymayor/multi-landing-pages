// src/pages/Home.jsx
import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col items-center justify-center p-8 font-sans">
      
      {/* Header and Introduction */}
      <header className="text-center mb-16 max-w-4xl">
        <h1 className="text-6xl font-extrabold mb-4 text-gray-900">
          Professional Frontend Portfolio 💼
        </h1>
        <p className="text-xl text-gray-600">
          A curated collection of modern, responsive, and industry-relevant web UI components built with **React** and **Tailwind CSS**.
        </p>
      </header>

      {/* Demo Projects Showcase */}
      <section className="w-full max-w-6xl">
        <h2 className="text-3xl font-bold text-center text-gray-700 mb-10 border-b pb-4">
          Project Demos
        </h2>
        
        <div className="grid gap-10 md:grid-cols-3">
          
          {/* 1. SaaS Landing Page Demo */}
          <a 
            href="/saas" 
            className="group block p-8 bg-white rounded-xl shadow-lg border border-gray-200 transition duration-300 hover:shadow-2xl hover:border-indigo-500"
          >
            <div className="text-4xl mb-4 text-indigo-600">🚀</div>
            <h3 className="text-2xl font-bold mb-2 text-gray-900 group-hover:text-indigo-600">
              High-Conversion SaaS Landing Page
            </h3>
            <p className="text-gray-500 mb-4">
              A comprehensive single-page application demonstrating best practices for product positioning, features showcase, and tiered pricing structures. (Theme: **SaaSly**)
            </p>
            <span className="text-indigo-600 font-semibold flex items-center">
              Explore Demo →
            </span>
          </a>

          {/* 2. NFT Minting Dapp Demo */}
          <a 
            href="/nft" 
            className="group block p-8 bg-white rounded-xl shadow-lg border border-gray-200 transition duration-300 hover:shadow-2xl hover:border-purple-500"
          >
            <div className="text-4xl mb-4 text-purple-600">⛓️</div>
            <h3 className="text-2xl font-bold mb-2 text-gray-900 group-hover:text-purple-600">
              Web3 Minting Interface (DApp UI)
            </h3>
            <p className="text-gray-500 mb-4">
              An interactive user interface for cryptocurrency-based applications, including wallet connection and real-time supply/cost calculation. (Theme: **CrystalNFT**)
            </p>
            <span className="text-purple-600 font-semibold flex items-center">
              Explore Demo →
            </span>
          </a>

          {/* 3. Placeholder / Business Demo */}
          <a 
            href="/business" 
            className="group block p-8 bg-white rounded-xl shadow-lg border border-gray-200 transition duration-300 hover:shadow-2xl hover:border-teal-500"
          >
            <div className="text-4xl mb-4 text-teal-600">🏢</div>
            <h3 className="text-2xl font-bold mb-2 text-gray-900 group-hover:text-teal-600">
              Standard Corporate Website Template
            </h3>
            <p className="text-gray-500 mb-4">
              A scalable foundation for a traditional business or consulting website, focusing on clear information hierarchy and brand presentation.
            </p>
            <span className="text-teal-600 font-semibold flex items-center">
              Explore Demo →
            </span>
          </a>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="mt-20 text-sm text-gray-500 border-t border-gray-200 pt-6">
        &copy; 2025 Developer Portfolio. All Rights Reserved.
      </footer>
    </div>
  );
}