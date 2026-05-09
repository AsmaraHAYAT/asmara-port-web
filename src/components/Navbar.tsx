import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-6">
      {/* Logo */}
      <h1 className="text-xl font-bold">
        AC<span className="text-pink-500">.</span>
      </h1>

      {/* Menu */}
      <div className="flex items-center gap-8 text-sm">
        <Link href="#">About</Link>
        <Link href="#">Experience</Link>
        <Link href="#">Projects</Link>
        <Link href="#">Contact</Link>

        <button className="border border-pink-500 text-pink-500 px-4 py-2 rounded-md hover:bg-pink-500 hover:text-white transition">
          Resume
        </button>
      </div>
    </nav>
  );
}