import React from 'react'
function App() {
  return (
    <div className="min-h-screen bg-[#efe1c2] text-black">

      {/* HEADER */}
      <header className="bg-black text-white p-6 border-b-4 border-pink-500">
        <div className="max-w-7xl mx-auto flex justify-between items-center">

          <div>
            <h1 className="text-5xl font-black text-cyan-400">
              ZEMUNSKA
            </h1>

            <h2 className="text-5xl font-black text-pink-500">
              GIMNAZIJA
            </h2>
          </div>

          <nav className="hidden md:flex gap-8 font-bold uppercase">
            <a href="#">Početna</a>
            <a href="#">Galerija</a>
            <a href="#">Kontakt</a>
          </nav>

        </div>
      </header>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-3 gap-10 items-center">

        {/* IMAGE LEFT */}
        <div className="rotate-[-4deg] bg-white p-4 shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1519452575417-564c1401ecc0?q=80&w=1200&auto=format&fit=crop"
            alt=""
            className="w-full h-[400px] object-cover"
          />
        </div>

        {/* CENTER */}
        <div className="text-center">

          <h1 className="text-[180px] leading-none font-black text-purple-700">
            30
          </h1>

          <h2 className="text-7xl font-black uppercase text-cyan-500">
            GODINA
          </h2>

          <h2 className="text-7xl font-black uppercase text-pink-500">
            MATURE!
          </h2>

          <p className="mt-8 bg-black text-yellow-200 inline-block px-8 py-4 text-2xl font-bold uppercase">
            Jedno odeljenje, zauvek prijatelji
          </p>

          <button className="mt-10 bg-yellow-400 px-8 py-4 text-2xl font-black uppercase shadow-xl">
            Prijavi se
          </button>
        </div>

        {/* IMAGE RIGHT */}
        <div className="rotate-[4deg] bg-white p-4 shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop"
            alt=""
            className="w-full h-[400px] object-cover"
          />
        </div>

      </section>

      {/* CARDS */}
      <section className="max-w-7xl mx-auto px-6 pb-20 grid lg:grid-cols-3 gap-8">

        {/* CARD 1 */}
        <div className="bg-black text-white p-8 rounded-3xl shadow-2xl">
          <h3 className="text-4xl font-black text-cyan-400 uppercase">
            O proslavi
          </h3>

          <div className="mt-8 space-y-4 text-2xl">
            <p>📅 23. Maj 2026.</p>
            <p>🕕 15:00h</p>
            <p>📍 Restoran Stara Carinarnica</p>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="bg-purple-700 text-white p-8 rounded-3xl shadow-2xl">
          <h3 className="text-4xl font-black uppercase">
            Galerija
          </h3>

          <div className="grid grid-cols-3 gap-3 mt-8">
            {[1,2,3].map((i) => (
              <img
                key={i}
                src={`https://picsum.photos/300/400?random=${i}`}
                alt=""
                className="h-40 w-full object-cover rounded-xl"
              />
            ))}
          </div>
        </div>

        {/* CARD 3 */}
        <div className="bg-pink-500 text-white p-8 rounded-3xl shadow-2xl">
          <h3 className="text-4xl font-black uppercase">
            Kontakt
          </h3>

          <input
            type="text"
            placeholder="Ime"
            className="w-full mt-8 p-4 rounded-xl text-black"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full mt-4 p-4 rounded-xl text-black"
          />

          <button className="w-full bg-black mt-6 p-4 rounded-xl uppercase font-black">
            Pošalji
          </button>
        </div>

      </section>

    </div>
  )
}

export default App
