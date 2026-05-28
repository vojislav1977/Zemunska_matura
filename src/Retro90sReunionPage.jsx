```jsx
export default function Retro90sReunionPage() {
  return (
    <div className="min-h-screen bg-[#efe1c2] text-white overflow-x-hidden font-sans">
      {/* NAVBAR */}
      <header className="bg-black border-b-4 border-pink-500 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full border-4 border-[#e8d6b4] flex items-center justify-center bg-[#f2e3c3] text-black text-xs font-bold text-center leading-tight">
              ZEMUNSKA
              <br />
              GIMNAZIJA
            </div>

            <div>
              <h1 className="text-4xl font-black uppercase leading-none text-cyan-400 tracking-wide">
                ZEMUNSKA
              </h1>
              <h2 className="text-4xl font-black uppercase text-pink-500 tracking-wide">
                GIMNAZIJA
              </h2>
            </div>
          </div>

          <nav className="hidden md:flex gap-10 text-lg uppercase tracking-widest font-bold">
            <a href="#" className="text-yellow-300 border-b-4 border-yellow-300 pb-1">
              Početna
            </a>
            <a href="#" className="hover:text-cyan-300 transition">
              O proslavi
            </a>
            <a href="#" className="hover:text-pink-400 transition">
              Galerija
            </a>
            <a href="#" className="hover:text-cyan-300 transition">
              Uspomene
            </a>
            <a href="#" className="hover:text-yellow-300 transition">
              Prijava
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative bg-[#e8d6b4] text-black overflow-hidden border-b-4 border-black">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8 px-6 py-16 items-center">

          {/* LEFT IMAGE */}
          <div className="rotate-[-5deg] bg-[#d9c49d] p-4 shadow-2xl border-4 border-[#c3aa7c]">
            <img
              src="https://images.unsplash.com/photo-1519452575417-564c1401ecc0?q=80&w=1200&auto=format&fit=crop"
              alt=""
              className="w-full h-[380px] object-cover grayscale"
            />
          </div>

          {/* CENTER */}
          <div className="text-center">
            <h1 className="text-[180px] font-black leading-none text-purple-700 drop-shadow-[8px_8px_0px_#000]">
              30
            </h1>

            <h2 className="text-7xl font-black uppercase text-cyan-500 drop-shadow-[5px_5px_0px_#000]">
              GODINA
            </h2>

            <h2 className="text-7xl font-black uppercase text-pink-500 drop-shadow-[5px_5px_0px_#000]">
              MATURE!
            </h2>

            <div className="mt-8 inline-block bg-black px-8 py-4">
              <p className="text-2xl uppercase text-[#f6e4b9] font-bold">
                JEDNO ODELJENJE, ZAUVEK PRIJATELJI
              </p>
            </div>

            <div className="mt-8 text-5xl font-black text-purple-700 italic">
              1994. – 2024.
            </div>

            <button className="mt-10 bg-yellow-400 hover:bg-yellow-300 text-black text-xl uppercase font-black px-8 py-4 shadow-[8px_8px_0px_#000] transition">
              Prijavi se
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="rotate-[5deg] bg-[#d9c49d] p-4 shadow-2xl border-4 border-[#c3aa7c]">
            <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop"
              alt=""
              className="w-full h-[380px] object-cover sepia"
            />
          </div>
        </div>
      </section>

      {/* CARDS */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-3 gap-8">

        {/* EVENT */}
        <div className="bg-black rounded-3xl p-8 shadow-[10px_10px_0px_#ff00aa]">
          <div className="inline-block bg-cyan-400 text-black px-6 py-2 text-3xl font-black uppercase mb-8">
            O PROSLAVI
          </div>

          <div className="space-y-6 text-2xl text-[#f3e4c3]">
            <p>📅 15. jun 2026.</p>
            <p>🕕 18:00 časova</p>
            <p>📍 Restoran “Sava”</p>
          </div>

          <button className="mt-10 w-full bg-yellow-400 text-black font-black uppercase text-xl py-4 rounded-xl">
            Prijavi se
          </button>
        </div>

        {/* GALLERY */}
        <div className="bg-purple-700 rounded-3xl p-8 shadow-[10px_10px_0px_#00d4ff]">
          <div className="inline-block bg-[#f0e1bc] text-purple-700 px-6 py-2 text-3xl font-black uppercase mb-8">
            GALERIJA
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[1,2,3].map((i) => (
              <img
                key={i}
                src={'https://picsum.photos/300/400?random=${i}'}
                className="h-56 w-full object-cover rounded-xl"
              />
            ))}
          </div>

          <button className="mt-8 w-full bg-cyan-400 text-black font-black uppercase py-4 rounded-xl text-xl">
            Sve slike
          </button>
        </div>

        {/* UPLOAD */}
        <div className="bg-[#ead7b3] text-black rounded-3xl p-8 shadow-[10px_10px_0px_#ff00aa]">
          <div className="inline-block bg-black text-pink-500 px-6 py-2 text-3xl font-black uppercase mb-8">
            DODAJ SLIKE
          </div>

          <div className="border-4 border-dashed border-zinc-600 rounded-2xl p-10 text-center bg-[#f6e8c6]">
            <div className="text-6xl mb-4">☁️</div>
            <p className="text-xl font-bold">
              Klikni ili prevuci slike ovde
            </p>
          </div>

          <button className="mt-8 w-full bg-pink-500 text-white font-black uppercase py-4 rounded-xl text-xl">
            Izaberi slike
          </button>
        </div>
      </section>
    </div>
  )
}
```
