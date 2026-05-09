"use client";

import { FaGithub, FaTiktok, FaInstagram, FaFacebook } from "react-icons/fa";

export default function SocialSidebar() {
  return (
    <div className="fixed left-5 bottom-10 flex flex-col gap-5 text-xl text-gray-700">

      <a 
        href="https://github.com/yourusername" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="GitHub Profile"
        className="hover:text-pink-500 transition"
      >
        <FaGithub />
      </a>

      <a 
        href="https://tiktok.com/@yourusername" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="TikTok Profile"
        className="hover:text-pink-500 transition"
      >
        <FaTiktok />
      </a>

      <a 
        href="https://instagram.com/yourusername" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="Instagram Profile"
        className="hover:text-pink-500 transition"
      >
        <FaInstagram />
      </a>

      <a 
        href="https://facebook.com/yourusername" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="Facebook Profile"
        className="hover:text-pink-500 transition"
      >
        <FaFacebook />
      </a>

    </div>
  );
}