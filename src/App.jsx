import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import WelcomeScreen from './components/WelcomeScreen'
import BirthdayHero from './components/BirthdayHero'
import MemoryGallery from './components/MemoryGallery'
import LoveLetter from './components/LoveLetter'
import ReasonsILoveYou from './components/ReasonsILoveYou'
import SpecialSurprise from './components/SpecialSurprise'
import FinalCelebration from './components/FinalCelebration'
import MusicPlayer from './components/MusicPlayer'
import Navigation from './components/Navigation'
import { birthdayData } from './data/birthdayData'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'

export default function App() {
  const [opened, setOpened] = useState(false)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    document.title = birthdayData.seoTitle
  }, [])

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [opened])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  const openSurprise = () => {
    setOpened(true)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const replay = () => {
    setOpened(false)
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <div className="page-shell min-h-[100svh]">
      <MusicPlayer active={opened} />

      <AnimatePresence mode="wait">
        {!opened ? <WelcomeScreen key="welcome" onOpen={openSurprise} /> : null}
      </AnimatePresence>

      {opened ? (
        <>
          <Navigation />
          <main className="pb-24">
            <BirthdayHero onExplore={() => scrollTo('memories')} />
            <MemoryGallery />
            <LoveLetter />
            <ReasonsILoveYou />
            <SpecialSurprise />
            <FinalCelebration onReplay={replay} />
          </main>
        </>
      ) : null}
    </div>
  )
}
