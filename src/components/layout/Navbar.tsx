import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { firm, navLinks } from '../../data/content'
import { useTheme } from '../../context/ThemeContext'
import { useScrollY } from '../../hooks/useScroll'
import { Button } from '../ui/Button'

export function Navbar() {
  const scrollY = useScrollY()
  const { theme, toggleTheme } = useTheme()
  const [mobileOpen, setMobileOpen] = useState(false)
  const scrolled = scrollY > 40

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/90 dark:bg-navy/90 backdrop-blur-xl shadow-sm border-b border-navy/5 dark:border-white/10'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="container-premium flex items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 xl:px-20 h-[72px] md:h-20"
        aria-label="Primary"
      >
        <a href="#home" className="group flex items-center gap-3 shrink-0">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-gold font-display text-lg font-bold group-hover:bg-navy-light transition-colors">
            A
          </span>
          <span className="font-display text-xl md:text-2xl font-semibold tracking-tight text-navy dark:text-cream">
            {firm.name}
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative px-3 py-2 text-sm font-medium text-navy/80 dark:text-cream/80 hover:text-navy dark:hover:text-cream transition-colors after:absolute after:left-3 after:right-3 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform hover:after:scale-x-100"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-navy/10 dark:border-white/15 text-navy dark:text-cream hover:bg-navy/5 dark:hover:bg-white/5 transition-colors"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <Button href="#appointment" className="hidden sm:inline-flex !px-5 !py-2.5 text-sm">
            Book Consultation
          </Button>

          <button
            type="button"
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-navy/10 dark:border-white/15 text-navy dark:text-cream"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden border-t border-navy/5 dark:border-white/10 bg-cream/95 dark:bg-navy/95 backdrop-blur-xl"
          >
            <ul className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-navy dark:text-cream hover:bg-gold/10"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <Button
                  href="#appointment"
                  className="w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  Book Consultation
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
