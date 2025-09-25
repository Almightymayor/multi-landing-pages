// SaaSLanding.jsx
import React from "react";
// You'd typically use a library like 'lucide-react' or 'react-icons' for actual icons.
const Icon = ({ children }) => <span className="text-3xl text-indigo-400 mr-4">{children}</span>; // Changed icon color for dark background

export default function SaaSLanding() {
  return (
    // Changed bg-gray-50 to dark background gradient
    <div className="min-h-screen bg-gray-900 text-white flex flex-col font-sans">
      
      {/* Navbar */}
      <nav className="sticky top-0 z-10 flex justify-between items-center p-6 bg-gray-800 shadow-xl border-b border-indigo-600/50">
        <div className="flex items-center space-x-6">
          {/* Added Back to Home Button */}
          <a 
            href="/" // Link back to the portfolio home
            className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-150"
          >
            ← Back to Home
          </a>
          <h1 className="text-3xl font-extrabold text-indigo-400 tracking-wider">
            SaaSly
          </h1>
        </div>
        
        <div className="space-x-6 hidden md:flex items-center">
          <a
            href="#features"
            className="text-gray-300 hover:text-indigo-400 transition duration-150 font-medium"
          >
            Features
          </a>
          <a
            href="#pricing"
            className="text-gray-300 hover:text-indigo-400 transition duration-150 font-medium"
          >
            Pricing
          </a>
          <button className="px-5 py-2 bg-indigo-600 text-white font-semibold rounded-full hover:bg-indigo-700 transition duration-150 shadow-md">
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero */}
      <header className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20 md:py-32">
        <span className="text-sm font-semibold uppercase text-indigo-400 bg-indigo-900/50 rounded-full px-3 py-1 mb-4">
          Launch faster
        </span>
        <h2 className="text-6xl md:text-7xl font-extrabold text-white mb-6 max-w-4xl leading-tight">
          The Future of <span className="text-indigo-400">Productivity</span> is Here
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mb-10">
          Streamline your workflow with our all-in-one SaaS solution. Stay
          productive, collaborate seamlessly, and watch your business grow faster.
        </p>
        <button className="px-8 py-4 bg-indigo-600 text-white text-lg font-bold rounded-xl hover:bg-indigo-700 transition duration-200 shadow-lg transform hover:scale-105">
          Start Your Free Trial →
        </button>
      </header>
      
      {/* --- */}
      
      {/* Features */}
      <section id="features" className="py-20 bg-gray-800 px-6">
        <h2 className="text-4xl font-bold text-center text-white mb-16">
          Everything You Need to Succeed
        </h2>
        <div className="max-w-6xl mx-auto grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Feature Card 1 */}
          <div className="p-8 bg-gray-700 rounded-2xl shadow-lg border-t-4 border-indigo-500 hover:shadow-xl transition duration-300">
            <div className="flex items-center mb-4">
              <Icon>🤝</Icon>
              <h3 className="font-extrabold text-xl text-white">
                Real-time Collaboration
              </h3>
            </div>
            <p className="text-gray-400">
              Work together in real-time with your team, no matter where they are. 
              Edit documents simultaneously and see updates instantly.
            </p>
          </div>
          {/* Feature Card 2 */}
          <div className="p-8 bg-gray-700 rounded-2xl shadow-lg border-t-4 border-indigo-500 hover:shadow-xl transition duration-300">
            <div className="flex items-center mb-4">
              <Icon>🤖</Icon>
              <h3 className="font-extrabold text-xl text-white">
                Workflow Automation
              </h3>
            </div>
            <p className="text-gray-400">
              Automate repetitive tasks and set up triggers to handle routine
              processes, freeing up your team to focus on high-value work.
            </p>
          </div>
          {/* Feature Card 3 */}
          <div className="p-8 bg-gray-700 rounded-2xl shadow-lg border-t-4 border-indigo-500 hover:shadow-xl transition duration-300">
            <div className="flex items-center mb-4">
              <Icon>📊</Icon>
              <h3 className="font-extrabold text-xl text-white">
                Insightful Analytics
              </h3>
            </div>
            <p className="text-gray-400">
              Track progress, measure success, and gain deep insights into your
              operations with powerful, easy-to-read dashboards and reports.
            </p>
          </div>
        </div>
      </section>

      {/* --- */}

      {/* Pricing - NEW SECTION ADDED */}
      <section id="pricing" className="py-20 bg-gray-900 px-6">
        <h2 className="text-4xl font-bold text-center text-white mb-12">
          Simple Pricing, Powerful Results
        </h2>
        <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3">
          {/* Starter Plan */}
          <div className="bg-gray-800 p-8 rounded-2xl shadow-xl text-center flex flex-col h-full border-b-8 border-indigo-700">
            <h3 className="text-2xl font-bold text-gray-200 mb-2">Starter</h3>
            <p className="text-gray-400 mb-6">Perfect for solo users.</p>
            <p className="text-5xl font-extrabold text-indigo-400 mb-1">
              $19
              <span className="text-xl font-normal text-gray-400">/mo</span>
            </p>
            <p className="text-sm text-gray-500 mb-8">billed annually</p>
            <ul className="text-left space-y-3 mb-10 flex-grow text-gray-300">
              <li className="flex items-start">
                <span className="text-indigo-400 mr-3 mt-1">✓</span> 5 Active Projects
              </li>
              <li className="flex items-start">
                <span className="text-indigo-400 mr-3 mt-1">✓</span> Standard Features
              </li>
              <li className="flex items-start">
                <span className="text-indigo-400 mr-3 mt-1">✓</span> Email Support
              </li>
            </ul>
            <button className="w-full py-3 border-2 border-indigo-600 text-indigo-400 font-semibold rounded-lg hover:bg-indigo-900 transition duration-200">
              Get Started
            </button>
          </div>

          {/* Pro Plan - Highlighted */}
          <div className="bg-gray-700 p-10 rounded-2xl shadow-2xl text-center flex flex-col h-full ring-4 ring-indigo-600 transform scale-105 z-[1]">
            <span className="absolute top-0 right-0 -mt-3 -mr-3 px-3 py-1 bg-indigo-600 text-white text-xs font-bold uppercase rounded-full tracking-wider">
              Most Popular
            </span>
            <h3 className="text-3xl font-bold text-indigo-400 mb-2">Pro</h3>
            <p className="text-gray-400 mb-6">Ideal for growing teams.</p>
            <p className="text-6xl font-extrabold text-indigo-400 mb-1">
              $49
              <span className="text-xl font-normal text-gray-400">/mo</span>
            </p>
            <p className="text-sm text-gray-500 mb-8">billed annually</p>
            <ul className="text-left space-y-3 mb-10 flex-grow text-gray-300">
              <li className="flex items-start">
                <span className="text-indigo-400 mr-3 mt-1">✓</span> Unlimited Projects
              </li>
              <li className="flex items-start">
                <span className="text-indigo-400 mr-3 mt-1">✓</span> Advanced Analytics
              </li>
              <li className="flex items-start">
                <span className="text-indigo-400 mr-3 mt-1">✓</span> Priority Support
              </li>
              <li className="flex items-start">
                <span className="text-indigo-400 mr-3 mt-1">✓</span> Custom Integrations
              </li>
            </ul>
            <button className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-200 shadow-md">
              Choose Pro
            </button>
          </div>

          {/* Enterprise Plan */}
          <div className="bg-gray-800 p-8 rounded-2xl shadow-xl text-center flex flex-col h-full border-b-8 border-gray-600">
            <h3 className="text-2xl font-bold text-gray-200 mb-2">Enterprise</h3>
            <p className="text-gray-400 mb-6">For large organizations.</p>
            <p className="text-5xl font-extrabold text-indigo-400 mb-1">
              Custom
            </p>
            <p className="text-sm text-gray-500 mb-8">contact us</p>
            <ul className="text-left space-y-3 mb-10 flex-grow text-gray-300">
              <li className="flex items-start">
                <span className="text-indigo-400 mr-3 mt-1">✓</span> Everything in Pro
              </li>
              <li className="flex items-start">
                <span className="text-indigo-400 mr-3 mt-1">✓</span> Dedicated Manager
              </li>
              <li className="flex items-start">
                <span className="text-indigo-400 mr-3 mt-1">✓</span> SLA & Security
              </li>
            </ul>
            <button className="w-full py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 transition duration-200">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* --- */}

      {/* Footer */}
      <footer className="bg-gray-800 text-center p-6 text-sm text-gray-400 border-t border-indigo-600/50">
        &copy; 2025 SaaSly. All rights reserved. Built by Daniel Moses.
      </footer>
    </div>
  );
}