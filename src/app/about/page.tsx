import Navbar from "@/components/Navbar";
import SocialSidebar from "@/components/SocialSidebar";
import Image from "next/image";

export default function About() {
  return (
    <main>
      <Navbar />
      <SocialSidebar />

      <section className="px-20 py-20 flex flex-col md:flex-row gap-16">
        
        {/* LEFT CONTENT */}
        <div className="flex-1">
          
          {/* Heading */}
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-pink-500 text-xl font-semibold">01.</h2>
            <h1 className="text-3xl font-bold">About Me</h1>
            <div className="h-[1px] bg-gray-300 flex-1"></div>
          </div>

          {/* Paragraphs */}
          <p className="text-gray-600 leading-7 mb-6">
            Hello! My name is Asmara and I enjoy creating things that live on the internet. 
            My interest in web development started back in 2015 when I decided to try editing 
            custom Tumblr themes — turns out hacking together a custom reblog button taught 
            me a lot about HTML & CSS!
          </p>

          <p className="text-gray-600 leading-7 mb-6">
            Fast-forward to today, and I've had the privilege of working at a{" "}
            <span className="text-pink-500">startup</span>, a{" "}
            <span className="text-pink-500">large corporation</span>, and a{" "}
            <span className="text-pink-500">design agency</span>. 
            My main focus these days is building accessible, inclusive products and 
            digital experiences for a variety of clients.
          </p>

          <p className="text-gray-600 mb-4">
            Here are a few technologies I've been working with recently:
          </p>

          {/* Skills List */}
          <div className="grid grid-cols-2 gap-2 text-gray-700 text-sm">
            <p>▸ JavaScript (ES6+)</p>
            <p>▸ TypeScript</p>
            <p>▸ React</p>
            <p>▸ Next.js</p>
            <p>▸ Node.js</p>
            <p>▸ PostgreSQL</p>
            <p>▸ Tailwind CSS</p>
            <p>▸ GraphQL</p>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex-1 flex justify-center">
          <div className="bg-pink-200 p-6 rounded-lg">
            <Image
              src="/about.jpg"   // 👈 your image
              alt="Asmara"
              width={300}
              height={300}
              className="rounded-lg object-cover"
            />
          </div>
        </div>

      </section>
    </main>
  );
}