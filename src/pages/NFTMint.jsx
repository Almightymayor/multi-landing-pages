// NFTMint.jsx
import React, { useState } from "react";

// Placeholder data for the minting status
const MAX_SUPPLY = 10000;
const NFTS_MINTED = 4500;
const MINT_PRICE_ETH = 0.05;

export default function NFTMint() {
  const [mintCount, setMintCount] = useState(1);
  const totalCost = (mintCount * MINT_PRICE_ETH).toFixed(2);

  const handleMint = () => {
    alert(`Attempting to mint ${mintCount} NFTs for ${totalCost} ETH! (Placeholder action)`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black flex flex-col text-white font-sans">
      
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 border-b border-indigo-800/50 backdrop-blur-sm">
        <div className="flex items-center space-x-6">
          {/* Added Back to Home Button */}
          <a 
            href="/" 
            className="px-4 py-2 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition duration-150"
          >
            ← Back to Home
          </a>
          <h1 className="text-3xl font-extrabold text-purple-400 tracking-wider">
            CrystalNFT 💎
          </h1>
        </div>
        
        <button className="px-5 py-2 bg-purple-600 font-semibold rounded-full hover:bg-purple-700 transition duration-200 shadow-lg">
          Connect Wallet
        </button>
      </nav>

      {/* Hero & Minting Interface */}
      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center p-6 md:p-12">
        
        {/* Left Side: Project Info */}
        <section className="text-center lg:text-left lg:w-1/2 mb-12 lg:mb-0 lg:pr-12">
          <h2 className="text-6xl font-extrabold mb-4 leading-tight">
            Mint Your <span className="text-purple-400">Crystal NFT</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-xl mb-8">
            Own a unique digital collectible from a limited supply. Each Crystal is a key to our DAO and future airdrops.
          </p>

          {/* Supply Stats */}
          <div className="bg-indigo-900/50 p-6 rounded-xl shadow-2xl border border-indigo-700/50 max-w-xs mx-auto lg:mx-0">
            <p className="text-lg font-bold uppercase tracking-widest text-purple-400 mb-3">Supply</p>
            <div className="flex justify-between items-center text-3xl font-bold">
              <span>{NFTS_MINTED.toLocaleString()}</span>
              <span className="text-gray-400">/</span>
              <span>{MAX_SUPPLY.toLocaleString()}</span>
            </div>
            <div className="w-full bg-black h-3 rounded-full mt-3">
              <div 
                className="bg-purple-500 h-3 rounded-full transition-all duration-1000"
                style={{ width: `${(NFTS_MINTED / MAX_SUPPLY) * 100}%` }}
              ></div>
            </div>
          </div>
        </section>

        {/* Right Side: Minting Card */}
        <section className="w-full max-w-md bg-indigo-900/70 p-8 rounded-2xl shadow-2xl border border-purple-500/50 backdrop-blur-md">
          <div className="text-center mb-6">
            <p className="text-2xl font-bold text-gray-200">Price Per NFT</p>
            <p className="text-4xl font-extrabold text-purple-400 mt-1">
              {MINT_PRICE_ETH.toFixed(2)} ETH
            </p>
          </div>
          
          <div className="w-full border-t border-indigo-700 my-6"></div>

          {/* Quantity Controls */}
          <div className="flex items-center justify-between mb-8 p-3 bg-indigo-900 rounded-lg">
            <button 
              onClick={() => setMintCount(Math.max(1, mintCount - 1))}
              className="px-4 py-2 text-3xl font-bold text-gray-300 hover:text-white transition duration-150"
            >
              -
            </button>
            <span className="text-4xl font-extrabold px-6">{mintCount}</span>
            <button 
              onClick={() => setMintCount(mintCount + 1)}
              className="px-4 py-2 text-3xl font-bold text-gray-300 hover:text-white transition duration-150"
            >
              +
            </button>
          </div>

          {/* Total Cost */}
          <div className="flex justify-between items-center text-xl font-semibold mb-6">
            <span>TOTAL COST:</span>
            <span className="text-purple-400">{totalCost} ETH</span>
          </div>

          {/* Mint Button */}
          <button 
            onClick={handleMint}
            className="w-full py-4 bg-purple-600 text-white text-xl font-bold rounded-xl shadow-xl hover:bg-purple-700 transition duration-200 transform hover:scale-[1.01] disabled:opacity-50"
          >
            MINT {mintCount} NFT(s)
          </button>
        </section>
      </main>

      {/* Footer */}
      <footer className="text-center p-4 text-sm text-gray-400 border-t border-indigo-800/50">
        &copy; 2025 CrystalNFT. All rights reserved. Built for the Decentralized Web.
      </footer>
    </div>
  );
}