"use client";

import Navbar from "@/components/Navbar";
import SocialSidebar from "@/components/SocialSidebar";

export default function Experience() {
  return (
    <main>
      <Navbar />
      <SocialSidebar />

      <section className="px-24 py-20">
        
        {/* Heading */}
        <div className="flex items-center gap-6 mb-16">
          <span className="text-pink-500 text-xl font-semibold">02.</span>
          <h2 className="text-3xl font-bold text-gray-900">
            Where I've Worked
          </h2>
          <div className="flex-1 h-[1px] bg-gray-300 ml-4"></div>
        </div>

        <div className="flex gap-12">
          
          {/* LEFT TABS */}
          <div className="flex flex-col border-l border-gray-300 min-w-[180px]">
            
            <button className="px-6 py-3 text-left text-pink-500 bg-pink-50 border-l-2 border-pink-500">
              TechCorp
            </button>

            <button className="px-6 py-3 text-left text-gray-600 hover:bg-pink-50">
              StartupXYZ
            </button>

            <button className="px-6 py-3 text-left text-gray-600 hover:bg-pink-50">
              DesignStudio
            </button>

          </div>

          {/* RIGHT CONTENT */}
          <div className="max-w-2xl">
            
            <h3 className="text-xl font-semibold text-gray-900">
              Senior Full Stack Developer{" "}
              <span className="text-pink-500">@ TechCorp</span>
            </h3>

            <p className="text-gray-500 text-sm mt-2 mb-8">
              2022 — Present
            </p>

            <ul className="space-y-5 text-gray-700 leading-7">
              
              <li className="flex items-start gap-3">
                <span className="text-pink-500 mt-1">▸</span>
                Lead development of customer-facing web applications using React, Next.js, and TypeScript
              </li>

              <li className="flex items-start gap-3">
                <span className="text-pink-500 mt-1">▸</span>
                Architect and implement scalable backend services with Node.js and PostgreSQL
              </li>

              <li className="flex items-start gap-3">
                <span className="text-pink-500 mt-1">▸</span>
                Mentor junior developers and conduct code reviews to maintain code quality
              </li>

              <li className="flex items-start gap-3">
                <span className="text-pink-500 mt-1">▸</span>
                Collaborate with design and product teams to deliver user-centered features
              </li>

            </ul>

          </div>

        </div>
      </section>
    </main>
  );
}