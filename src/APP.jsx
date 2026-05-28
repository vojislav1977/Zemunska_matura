import { useEffect, useState } from 'react'

import Home from './pages/Home'

function App() {

  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {

    const savedTheme = localStorage.getItem('theme')

    if (savedTheme === 'dark') {
      setDarkMode(true)
      document.body.classList.add('dark')
    }

  }, [])

  function toggleDarkMode() {

    setDarkMode(!darkMode)

    if (!darkMode) {

      document.documentElement.classList.add('dark')

      localStorage.setItem('theme', 'dark')

    } else {

      document.body.classList.remove('dark')

      localStorage.setItem('theme', 'light')
    }
  }

  return (

    <div className="transition-colors duration-500 bg-white dark:bg-zinc-950 min-h-screen">

      {/* DARK MODE BUTTON */}
      <button
        onClick={toggleDarkMode}
        className="fixed bottom-6 right-6 z-[999] bg-black dark:bg-white text-white dark:text-black px-5 py-4 rounded-full shadow-2xl text-2xl hover:scale-110 transition"
      >
        {darkMode ? '☀️' : '🌙'}
      </button>

      <Home />

    </div>
  )
}

export default App
