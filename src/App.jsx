import React from 'react'
import Hero from './components/Hero'
import BentoGrid from './components/BentoGrid'
import Experience from './components/Experience'
import Contact from './components/Contact'
import ThemeToggle from './components/ThemeToggle'

function App() {
  return (
    <>
      <ThemeToggle />
      <main>
        <Hero />
        <BentoGrid />
        <Experience />
        <Contact />
      </main>
    </>
  )
}

export default App
