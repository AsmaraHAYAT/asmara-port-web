import Navbar from "@/components/Navbar";
import SocialSidebar from "@/components/SocialSidebar";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <Navbar />
      <SocialSidebar />

      <section className="min-h-screen flex items-center justify-between px-20">
        
        {/* LEFT CONTENT */}
        <div className="max-w-xl">
          <p className="text-pink-500 mb-4">Hi, my name is</p>

          <h1 className="text-6xl font-bold text-gray-900">
            Asmara Lali.
          </h1>

          <h2 className="text-5xl font-bold text-gray-500 mt-2">
            I build things for the web.
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            I'm a full-stack developer specializing in building exceptional digital experiences.
            Currently focused on creating accessible, human-centered products.
          </p>

          <button className="mt-8 border border-pink-500 text-pink-500 px-6 py-3 rounded-md hover:bg-pink-500 hover:text-white transition">
            Check out my work
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hidden md:block">
          <Image
            src="/profile.jpg"   // put your image in public folder
            alt="Asmara"
            width={350}
            height={350}
            className="rounded-2xl shadow-lg"
          />
        </div>

      </section>
    </main>
  );
}