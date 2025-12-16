import Image from "next/image";
import React from "react";

function Header() {
  return (
    <header className="backdrop-blur sticky top-0 z-30 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <Image src={"/file.svg"} width={120} height={120} alt="brand logo" />

          <div>
            <h1 className="font-serif text-4xl text-cocoa-brown font-semibold">
              Home Smart Pick
            </h1>
            <p className="text-xs text-cocoa-brown">
              Recensioni elettrodomestici · Offerte Amazon
            </p>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm text-drab-dark-brown">
          <a href="#featured" className="hover:text-cocoa-brown">
            In primo piano
          </a>
          <a href="#categorie" className="hover:text-cocoa-brown">
            Categorie
          </a>
          <a href="#ultime" className="hover:text-cocoa-brown">
            Ultime recensioni
          </a>
          <a href="#guida-acquisto" className="hover:text-cocoa-brown">
            Guide
          </a>
          <a href="#about" className="hover:text-cocoa-brown">
            Chi siamo
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#newsletter"
            className="hidden sm:inline-block px-3 py-2 rounded-lg text-sm bg-green shadow"
          >
            Iscriviti
          </a>
          <button className="p-2 rounded-lg bg-white/80 shadow md:hidden">
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
