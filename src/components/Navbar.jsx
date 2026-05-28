import { useState } from 'react'

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-black border-b-4 border-pink-500 sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        {/* LOGO */}
        <div>
          <h1 className="text-4xl font-black text-cyan-400 leading-none neon-cyan">
            ZEMUNSKA
          </h1>

          <h2 className="text-4xl font-black text-pink-500 leading-none neon-pink">
            GIMNAZIJA
          </h2>
        </div>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex gap-8 uppercase font-bold text-white">
          <a href="#" className="hover:text-cyan-400 transition">
            Početna
          </a>

          <a href="#gallery" className="hover:text-pink-500 transition" > Galerija </a>

          <a href="#contact" className="hover:text-pink-500 transition" > Kontakt </a>
        </nav>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden text-white text-4xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-black border-t border-pink-500 px-6 py-6 flex flex-col gap-6 text-xl uppercase font-bold text-white animate-fade">

          <a href="#" className="hover:text-cyan-400">
            Početna
          </a>

          <a href="#gallery" className="hover:text-pink-500 transition" > Galerija </a>

          <a href="#" className="hover:text-yellow-300">
            Kontakt
          </a>

        </div>
      )}

    </header>
  )
}

export default Navbar