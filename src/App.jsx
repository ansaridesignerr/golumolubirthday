import { useEffect } from 'react'
import Hero from './components/Hero.jsx'
import MemoryCollage from './components/MemoryCollage.jsx'
import BirthdayGift from './components/BirthdayGift.jsx'
import BirthdayLetter from './components/BirthdayLetter.jsx'
import FinalSurprise from './components/FinalSurprise.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'

export default function App() {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
  return (<main><Hero /><MemoryCollage /><BirthdayGift /><BirthdayLetter /><FinalSurprise /><MusicPlayer /></main>)
}
