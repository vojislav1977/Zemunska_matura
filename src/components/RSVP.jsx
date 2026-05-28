
import { useState } from 'react'

import { collection, addDoc } from 'firebase/firestore'

import { db } from '../firebase'

function RSVP() {

  const [name, setName] = useState('')

  const [email, setEmail] = useState('')

  const [message, setMessage] = useState('')

  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {

    e.preventDefault()

    try {

      setLoading(true)

      await addDoc(collection(db, 'guests'), {
        name,
        email,
        message,
        createdAt: new Date(),
      })

      alert('Prijava uspešno poslata!')

      setName('')
      setEmail('')
      setMessage('')

    } catch (error) {

      console.error(error)

      alert('Greška.')

    } finally {

      setLoading(false)

    }
  }

  return (
    <section id="contact" className="bg-[#efe1c2] dark:bg-zinc-950 py-24" >

      <div className="max-w-3xl mx-auto px-6">

        <h2 className="text-6xl font-black text-center text-pink-500 neon-pink uppercase">
          Prijava
        </h2>

        <form
          onSubmit={handleSubmit}
          className="bg-black mt-16 p-10 rounded-3xl shadow-2xl"
        >

          <input
            type="text"
            placeholder="Ime i prezime"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-5 rounded-2xl mb-6 text-white bg-zinc-900 border border-zinc-700"
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-5 rounded-2xl mb-6 text-white bg-zinc-900 border border-zinc-700"
            required
          />

          <textarea
            placeholder="Poruka..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-5 rounded-2xl mb-6 text-white bg-zinc-900 border border-zinc-700 h-40"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-pink-500 hover:bg-pink-600 transition p-5 rounded-2xl text-2xl font-black uppercase"
          >

            {loading ? 'Slanje...' : 'Pošalji prijavu'}

          </button>

        </form>

      </div>

    </section>
  )
}

export default RSVP