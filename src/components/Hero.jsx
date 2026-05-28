import { motion } from 'framer-motion'

function Hero() {
  return (

    <motion.section
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}

      style={{
        backgroundAttachment: 'fixed',
      }}

      className="relative overflow-hidden bg-[#efe1c2] dark:bg-zinc-950 bg-[radial-gradient(circle_at_top_left,_rgba(255,0,170,0.2),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(0,217,255,0.2),transparent_30%)]"
    >

      {/* FLOATING GLOW */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-pink-500/20 blur-[120px] rounded-full floating"></div>

      <div className="absolute bottom-20 right-20 w-72 h-72 bg-cyan-400/20 blur-[120px] rounded-full floating"></div>

      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-3 gap-10 items-center relative z-10">

        {/* LEFT IMAGE */}
        <div className="rotate-[-4deg] bg-white p-4 shadow-2xl">

          <img
            src="https://images.unsplash.com/photo-1519452575417-564c1401ecc0?q=80&w=1200&auto=format&fit=crop"
            alt=""
            className="w-full h-[400px] object-cover"
          />

        </div>

        {/* CENTER */}
        <div className="text-center">

          <h1 className="text-[180px] leading-none font-black text-purple-700 drop-shadow-[0_0_30px_rgba(168,85,247,0.8)]">
            30
          </h1>

          <h2 className="text-7xl font-black uppercase text-cyan-500 neon-cyan">
            GODINA
          </h2>

          <h2 className="text-7xl font-black uppercase text-pink-500 neon-pink">
            MATURE!
          </h2>

          <p className="mt-8 bg-black text-yellow-200 inline-block px-8 py-4 text-2xl font-bold uppercase">
            Jedno odeljenje, zauvek prijatelji
          </p>

          <a href="#contact" className="mt-10 inline-block bg-yellow-400 px-8 py-4 text-2xl font-black uppercase shadow-xl hover:scale-105 transition" > Prijavi se </a>

        </div>

        {/* RIGHT IMAGE */}
        <div className="rotate-[4deg] bg-white p-4 shadow-2xl">

          <img
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop"
            alt=""
            className="w-full h-[400px] object-cover"
          />

        </div>

      </div>

    </motion.section>
  )
}

export default Hero