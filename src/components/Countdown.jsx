import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

function Countdown() {
  const targetDate = new Date('2031-05-24T18:00:00').getTime()

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime()
      const distance = targetDate - now

      if (distance <= 0) {
        clearInterval(interval)
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        ),
        minutes: Math.floor(
          (distance % (1000 * 60 * 60)) / (1000 * 60)
        ),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <motion.section
      className="bg-black dark:bg-zinc-950 py-20 border-y-4 border-pink-500 text-white flex flex-col items-center gap-6"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl font-bold">Countdown</h2>

      <div className="flex gap-6 text-center text-xl">
        <div>
          <p className="text-4xl">{timeLeft.days}</p>
          <span>Days</span>
        </div>

        <div>
          <p className="text-4xl">{timeLeft.hours}</p>
          <span>Hours</span>
        </div>

        <div>
          <p className="text-4xl">{timeLeft.minutes}</p>
          <span>Minutes</span>
        </div>

        <div>
          <p className="text-4xl">{timeLeft.seconds}</p>
          <span>Seconds</span>
        </div>
      </div>
    </motion.section>
  )
}

export default Countdown