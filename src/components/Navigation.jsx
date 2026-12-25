import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { birthdayData } from '../data/birthdayData'

export default function Navigation() {
  const [open, setOpen] = useState(false)

  const goTo = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav
      className="fixed inset-x-0 top-0 z-30 px-3 pt-3"
      aria-label="Birthday journey"
    >
      <div className="glass mx-auto flex max-w-5xl items-center justify-between rounded-full px-4 py-2">
        <a href="#celebration" className="font-serif text-lg text-deep-rose">
          For Priti
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {birthdayData.nav.map((item) => (
            <button
              key={item.id}
              type="button"
              className="rounded-full px-3 py-2 text-sm text-ink/80 hover:bg-blush"
              onClick={() => goTo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-blush text-deep-rose md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="glass mx-auto mt-2 max-w-5xl rounded-3xl p-3 md:hidden">
          {birthdayData.nav.map((item) => (
            <button
              key={item.id}
              type="button"
              className="block w-full rounded-2xl px-4 py-3 text-left text-ink hover:bg-blush"
              onClick={() => goTo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
    </nav>
  )
}
