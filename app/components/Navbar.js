"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-bold text-blue-700">
          Outpro<span className="text-black">.India</span>
        </h1>

        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <ul className="hidden md:flex gap-8 font-medium">
          <li><a href="#home" className="hover:text-blue-600">Home</a></li>
          <li><a href="#about" className="hover:text-blue-600">About</a></li>
          <li><a href="#services" className="hover:text-blue-600">Services</a></li>
          <li><a href="#portfolio" className="hover:text-blue-600">Portfolio</a></li>
          <li><a href="#testimonials" className="hover:text-blue-600">Testimonials</a></li>
          <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
        </ul>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t">
          <ul className="flex flex-col text-center">
            <li className="p-4 border-b"><a href="#home">Home</a></li>
            <li className="p-4 border-b"><a href="#about">About</a></li>
            <li className="p-4 border-b"><a href="#services">Services</a></li>
            <li className="p-4 border-b"><a href="#portfolio">Portfolio</a></li>
            <li className="p-4 border-b"><a href="#testimonials">Testimonials</a></li>
            <li className="p-4"><a href="#contact">Contact</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
}