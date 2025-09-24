// BusinessLanding.jsx
import React from "react";

// Placeholder component for an icon (using simple SVG for demonstration)
const Icon = ({ children }) => (
  <div className="text-4xl text-orange-400 mb-4">{children}</div> // Adjusted icon color for dark theme
);

export default function BusinessLanding() {
  return (
    // Changed min-h-screen bg-white to dark background
    <div className="min-h-screen bg-gray-900 text-white flex flex-col font-sans">
                  {/* 1. Navbar */}     {" "}
      <nav className="flex justify-between items-center px-4 md:px-12 py-4 bg-gray-800 shadow-xl sticky top-0 z-20 border-b border-orange-600/50">
               {" "}
        <div className="flex items-center space-x-6">
                    {/* Added Back to Home Button */}         {" "}
          <a
            href="/"
            className="px-4 py-2 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition duration-150"
          >
                        ← Back to Home          {" "}
          </a>
                   {" "}
          <h1 className="text-3xl font-extrabold text-orange-400 tracking-tight">
                        BizBrand          {" "}
          </h1>
                 {" "}
        </div>
                        {/* Navigation Links */}       {" "}
        <div className="hidden md:flex space-x-8 text-gray-300 font-medium">
                   {" "}
          <a href="#about" className="hover:text-orange-400 transition">
            About
          </a>
                   {" "}
          <a href="#services" className="hover:text-orange-400 transition">
            Services
          </a>
                   {" "}
          <a href="#portfolio" className="hover:text-orange-400 transition">
            Portfolio
          </a>
                   {" "}
          <a href="#contact" className="hover:text-orange-400 transition">
            Contact
          </a>
                 {" "}
        </div>
                        {/* CTA button */}       {" "}
        <a
          href="#contact"
          className="px-4 py-2 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition duration-300 hidden sm:block"
        >
                    Get Started        {" "}
        </a>
             {" "}
      </nav>
            {/* 2. Hero Section */}     {" "}
      <header className="flex-1 flex flex-col items-center justify-center text-center px-4 py-24 md:py-32 bg-gray-900">
               {" "}
        <div className="max-w-4xl">
                   {" "}
          <span className="inline-block bg-orange-900/50 text-orange-300 text-xs font-medium px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
                        Results Driven Design          {" "}
          </span>
                   {" "}
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
                        Stop Losing Sales. Start{" "}
            <span className="text-orange-400">
              Growing Your Business Online
            </span>
                     {" "}
          </h2>
                   {" "}
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-10">
                        Get a professional, modern website tailored for your
            local business. We attract customers, showcase your best work, and
            deliver a measurable ROI.          {" "}
          </p>
                   {" "}
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                       {" "}
            <a
              href="#contact"
              className="px-8 py-4 text-lg font-bold bg-orange-600 text-white rounded-xl shadow-2xl shadow-orange-700/50 hover:bg-orange-700 transform hover:scale-105 transition duration-300 ease-in-out"
            >
                            Launch Your Site Today →            {" "}
            </a>
                       {" "}
            <a
              href="#portfolio"
              className="px-8 py-4 text-lg font-bold bg-gray-800 text-gray-200 border-2 border-gray-700 rounded-xl hover:bg-gray-700 transition duration-300 ease-in-out"
            >
                            See Our Portfolio            {" "}
            </a>
                     {" "}
          </div>
                 {" "}
        </div>
             {" "}
      </header>
            ---       {/* 3. About Section (Content Added) */}     {" "}
      <section id="about" className="py-20 md:py-32 px-4 bg-gray-800">
               {" "}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                   {" "}
          <div>
                       {" "}
            <h3 className="text-xs text-orange-400 font-semibold uppercase tracking-widest mb-2">
              Our Story, Your Growth
            </h3>
                       {" "}
            <h2 className="text-4xl font-bold text-white mb-6">
                            Empowering Local Businesses to Thrive Digitally    
                     {" "}
            </h2>
                       {" "}
            <p className="text-gray-400 text-lg mb-4">
                            We started **BizBrand** because we saw too many
              excellent local services stuck with outdated, ineffective
              websites. We believe that professional, modern design shouldn't be
              reserved for big corporations. **Your website should be your best
              salesperson.**            {" "}
            </p>
                       {" "}
            <p className="text-gray-400 text-lg mb-6">
                            Our small, dedicated team combines design flair with
              conversion strategy, ensuring your website doesn't just look
              great—it actually **delivers paying customers**. We're not just
              builders; we're your digital growth partners.            {" "}
            </p>
                                    {/* Value Props */}           {" "}
            <ul className="space-y-2 text-gray-300 font-medium">
                             {" "}
              <li className="flex items-center">
                <span className="text-orange-400 mr-2">✓</span> **Focus on
                ROI:** We measure success by your new leads and sales.
              </li>
                             {" "}
              <li className="flex items-center">
                <span className="text-orange-400 mr-2">✓</span> **Local
                Experts:** We understand the unique needs of service-based
                businesses.
              </li>
                             {" "}
              <li className="flex items-center">
                <span className="text-orange-400 mr-2">✓</span> **Ongoing
                Support:** Your website stays fast, secure, and current.
              </li>
                         {" "}
            </ul>
                     {" "}
          </div>
                              {/* Visual Placeholder Updated */}         {" "}
          <div className="relative bg-gray-700 h-64 md:h-96 rounded-xl shadow-2xl overflow-hidden">
                       {" "}
            {/* Keeping the background image/style but darkening it */}         
             {" "}
            <div
              className="absolute inset-0 bg-cover bg-center opacity-30"
              style={{
                backgroundImage:
                  'url("https://images.unsplash.com/photo-1582213782179-e0d53f2dc28d?fit=crop&w=800&q=80")',
              }}
            ></div>
                       {" "}
            <div className="absolute inset-0 bg-gray-900 opacity-60"></div>     
                 {" "}
            <div className="relative p-8 h-full flex items-end">
                             {" "}
              <blockquote className="text-white italic text-xl">
                                    "BizBrand didn't just build us a site, they
                built us a client machine."                    {" "}
                <footer className="text-sm mt-2 not-italic font-light text-gray-300">
                  — Sarah J., Local Cafe Owner
                </footer>
                               {" "}
              </blockquote>
                         {" "}
            </div>
                     {" "}
          </div>
                 {" "}
        </div>
             {" "}
      </section>
            ---       {/* 4. Services Section (Content Added) */}     {" "}
      <section id="services" className="py-20 md:py-32 px-4 bg-gray-900">
               {" "}
        <div className="max-w-6xl mx-auto text-center">
                   {" "}
          <h3 className="text-xs text-orange-400 font-semibold uppercase tracking-widest mb-2">
            What We Do
          </h3>
                   {" "}
          <h2 className="text-4xl font-bold text-white mb-12">
                        Our All-in-One Digital Growth Blueprint          {" "}
          </h2>
                             {" "}
          <div className="grid md:grid-cols-3 gap-8">
                                    {/* Service 1: Custom Design */}           {" "}
            <div className="p-8 bg-gray-800 border border-gray-700 rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
                            <Icon>💡</Icon>             {" "}
              <h4 className="text-xl font-bold text-white mb-3">
                Custom Website Design
              </h4>
                           {" "}
              <p className="text-gray-400">
                                A gorgeous, mobile-first design built
                specifically for your business. We ensure seamless user
                experience across all devices.              {" "}
              </p>
                         {" "}
            </div>
                        {/* Service 2: SEO/Visibility */}           {" "}
            <div className="p-8 bg-gray-800 border border-gray-700 rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
                            <Icon>🚀</Icon>             {" "}
              <h4 className="text-xl font-bold text-white mb-3">
                Local SEO Optimization
              </h4>
                           {" "}
              <p className="text-gray-400">
                                We optimize your site for Google's local search
                algorithms, ensuring customers in your service area find *you*
                first.              {" "}
              </p>
                         {" "}
            </div>
                        {/* Service 3: Maintenance */}           {" "}
            <div className="p-8 bg-gray-800 border border-gray-700 rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
                            <Icon>🛡️</Icon>             {" "}
              <h4 className="text-xl font-bold text-white mb-3">
                Security & Maintenance
              </h4>
                           {" "}
              <p className="text-gray-400">
                                Stay protected and fast. We handle hosting,
                security updates, backups, and performance monitoring so you
                don't have to.              {" "}
              </p>
                         {" "}
            </div>
                     {" "}
          </div>
                   {" "}
          <p className="mt-10 text-gray-400 text-lg">
                          Need something custom?{" "}
            <a
              href="#contact"
              className="text-orange-400 font-semibold hover:text-orange-500 underline"
            >
              Get in touch
            </a>{" "}
            to discuss a tailored solution.          {" "}
          </p>
                 {" "}
        </div>
             {" "}
      </section>
                  ---       {/* 5. Portfolio Section (Content Added) */}     {" "}
      <section id="portfolio" className="py-20 md:py-32 px-4 bg-gray-800">
               {" "}
        <div className="max-w-6xl mx-auto text-center">
                   {" "}
          <h3 className="text-xs text-orange-400 font-semibold uppercase tracking-widest mb-2">
            Proof of Work
          </h3>
                   {" "}
          <h2 className="text-4xl font-bold text-white mb-12">
                        Real Results for Real Businesses          {" "}
          </h2>
                             {" "}
          <div className="grid md:grid-cols-3 gap-6">
                                    {/* Project 1 */}           {" "}
            <div className="bg-gray-700 p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 text-left">
                             {" "}
              <div className="bg-blue-900/50 h-40 rounded-lg mb-4 flex items-center justify-center text-gray-400 font-bold">
                [Plumbing Co. Site Mockup]
              </div>
                             {" "}
              <p className="font-bold text-white text-lg">
                Metro Plumbing Inc.
              </p>
                             {" "}
              <p className="text-sm text-gray-400 mb-2">
                Lead Generation Website
              </p>
                             {" "}
              <p className="text-orange-400 font-semibold text-sm">
                ↑ 45% Increase in Call Bookings
              </p>
                         {" "}
            </div>
                                    {/* Project 2 */}           {" "}
            <div className="bg-gray-700 p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 text-left">
                             {" "}
              <div className="bg-green-900/50 h-40 rounded-lg mb-4 flex items-center justify-center text-gray-400 font-bold">
                [Retail Shop Site Mockup]
              </div>
                             {" "}
              <p className="font-bold text-white text-lg">
                The Corner Bookstore
              </p>
                             {" "}
              <p className="text-sm text-gray-400 mb-2">
                Online Inventory & E-commerce
              </p>
                             {" "}
              <p className="text-orange-400 font-semibold text-sm">
                ↓ 80% Reduction in Bounce Rate
              </p>
                         {" "}
            </div>
                                    {/* Project 3 */}           {" "}
            <div className="bg-gray-700 p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 text-left">
                             {" "}
              <div className="bg-purple-900/50 h-40 rounded-lg mb-4 flex items-center justify-center text-gray-400 font-bold">
                [Dentist Site Mockup]
              </div>
                             {" "}
              <p className="font-bold text-white text-lg">Dr. Chen Dentistry</p>
                             {" "}
              <p className="text-sm text-gray-400 mb-2">
                Patient Booking & Branding
              </p>
                             {" "}
              <p className="text-orange-400 font-semibold text-sm">
                ↑ 22% More Online Appointment Requests
              </p>
                         {" "}
            </div>
                     {" "}
          </div>
                   {" "}
          <a
            href="#contact"
            className="mt-12 inline-block px-8 py-3 text-lg font-bold text-orange-400 border-2 border-orange-600 rounded-xl hover:bg-orange-600 hover:text-white transition duration-300"
          >
                          View All Success Stories          {" "}
          </a>
                 {" "}
        </div>
             {" "}
      </section>
            ---       {/* 6. Contact Section (Form Structure Added) */}     {" "}
      <section id="contact" className="py-20 md:py-32 px-4 bg-gray-900">
               {" "}
        <div className="max-w-4xl mx-auto">
                   {" "}
          <div className="text-center mb-12">
                       {" "}
            <h3 className="text-xs text-orange-400 font-semibold uppercase tracking-widest mb-2">
              Let's Talk
            </h3>
                       {" "}
            <h2 className="text-4xl font-bold text-white mb-4">
                            Book Your Free 15-Minute Consultation            {" "}
            </h2>
                       {" "}
            <p className="text-gray-400 text-xl">
                            Tell us about your business goals. We'll show you
              exactly how a new website can help you achieve them.            {" "}
            </p>
                     {" "}
          </div>
                              {/* Simple Form Structure */}         {" "}
          <form className="bg-gray-800 p-8 md:p-12 rounded-xl shadow-2xl border border-gray-700">
                       {" "}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
                             {" "}
              <div>
                                   {" "}
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Your Name
                </label>
                                   {" "}
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 border border-gray-700 bg-gray-900 text-white rounded-lg focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Dappknight"
                />
                               {" "}
              </div>
                             {" "}
              <div>
                                   {" "}
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Business Email
                </label>
                                   {" "}
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 border border-gray-700 bg-gray-900 text-white rounded-lg focus:ring-orange-500 focus:border-orange-500"
                  placeholder="your@business.com"
                />
                               {" "}
              </div>
                         {" "}
            </div>
                                   {" "}
            <div className="mb-6">
                             {" "}
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Tell us about your project
              </label>
                             {" "}
              <textarea
                id="message"
                rows="4"
                className="w-full px-4 py-3 border border-gray-700 bg-gray-900 text-white rounded-lg focus:ring-orange-500 focus:border-orange-500"
                placeholder="e.g., I need a site to book repair appointments..."
              ></textarea>
                         {" "}
            </div>
                                   {" "}
            <div className="text-center">
                             {" "}
              <button
                type="submit"
                className="px-10 py-4 text-xl font-bold bg-orange-600 text-white rounded-xl shadow-xl hover:bg-orange-700 transition duration-300 w-full md:w-auto"
              >
                                  Submit & Get a Free Quote                {" "}
              </button>
                             {" "}
              <p className="text-sm text-gray-400 mt-4">
                We'll respond within 1 business day.
              </p>
                         {" "}
            </div>
                     {" "}
          </form>
                           {" "}
        </div>
             {" "}
      </section>
            ---       {/* 7. Footer */}     {" "}
      <footer className="bg-gray-900 text-center p-4 text-sm text-gray-500 border-t border-gray-700">
               {" "}
        <p>
          © 2025 BizBrand. All rights reserved. |{" "}
          <a href="/" className="underline hover:text-white">
            Back to Demos
          </a>
        </p>
             {" "}
      </footer>
         {" "}
    </div>
  );
}
