import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Masonry from 'react-masonry-css'
import { PhotoProvider, PhotoView } from 'react-photo-view'
import 'react-photo-view/dist/react-photo-view.css'

function Gallery() {

  const categories = {

    skola: Object.values(
      import.meta.glob('../assets/gallery/skola/*.{png,jpg,jpeg,webp}', {
        eager: true,
        import: 'default',
      })
    ),

    pre30godina: Object.values(
      import.meta.glob('../assets/gallery/pre30godina/*.{png,jpg,jpeg,webp}', {
        eager: true,
        import: 'default',
      })
    ),

    tridesetgodinakasnije: Object.values(
      import.meta.glob('../assets/gallery/tridesetgodinakasnije/*.{png,jpg,jpeg,webp}', {
        eager: true,
        import: 'default',
      })
    ),

  }

  const [activeCategory, setActiveCategory] = useState('skola')

  const breakpointColumnsObj = {
    default: 3,
    1100: 2,
    700: 1,
  }

  return (
    <section id="gallery" className="bg-black dark:bg-zinc-950 py-24 border-y-4 border-cyan-400 overflow-hidden" >

      <div className="max-w-7xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-6xl font-black uppercase text-center text-pink-500 neon-pink"
        >
          Galerija Uspomena
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center text-zinc-400 mt-6 text-xl"
        >
          Klikni na sliku za fullscreen prikaz
        </motion.p>

        {/* CATEGORY BUTTONS */}
        <div className="flex flex-wrap justify-center gap-4 mt-12">

          <button
            onClick={() => setActiveCategory('skola')}
            className={`px-6 py-3 rounded-full font-black uppercase transition duration-300 ${
              activeCategory === 'skola'
                ? 'bg-cyan-400 text-black scale-110'
                : 'bg-zinc-800 text-white hover:bg-cyan-400 hover:text-black'
            }`}
          >
            Škola
          </button>

          <button
            onClick={() => setActiveCategory('pre30godina')}
            className={`px-6 py-3 rounded-full font-black uppercase transition duration-300 ${
              activeCategory === 'pre30godina'
                ? 'bg-pink-500 text-black scale-110'
                : 'bg-zinc-800 text-white hover:bg-pink-500 hover:text-black'
            }`}
          >
            Pre 30 godina
          </button>

          <button
            onClick={() => setActiveCategory('tridesetgodinakasnije')}
            className={`px-6 py-3 rounded-full font-black uppercase transition duration-300 ${
              activeCategory === 'tridesetgodinakasnije'
                ? 'bg-yellow-400 text-black scale-110'
                : 'bg-zinc-800 text-white hover:bg-yellow-400 hover:text-black'
            }`}
          >
            30 godina kasnije
          </button>

        </div>

        {/* GALLERY */}
        <PhotoProvider key={activeCategory}>

          <AnimatePresence mode="wait">

            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.5 }}
            >

              <Masonry
                breakpointCols={breakpointColumnsObj}
                className="flex gap-8 mt-16"
                columnClassName="space-y-8"
              >

                {categories[activeCategory].map((image, index) => (

                  <PhotoView key={index} src={image}>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                      viewport={{ once: true }}
                      className="overflow-hidden rounded-3xl cursor-pointer bg-white/5 backdrop-blur-md border-2 border-pink-500 shadow-[0_0_30px_rgba(255,0,170,0.3)] hover:scale-[1.03] hover:rotate-1 transition duration-300"
                    >

                      <img
                        src={image}
                        alt=""
                        className={`w-full object-cover hover:scale-110 transition duration-700 ${
                          index % 3 === 0
                            ? 'h-[520px]'
                            : index % 2 === 0
                            ? 'h-[420px]'
                            : 'h-[320px]'
                        }`}
                      />

                    </motion.div>

                  </PhotoView>

                ))}

              </Masonry>

            </motion.div>

          </AnimatePresence>

        </PhotoProvider>

      </div>

    </section>
  )
}

export default Gallery