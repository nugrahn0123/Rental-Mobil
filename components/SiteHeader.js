'use client'

import Link from 'next/link'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight, Menu, X } from 'lucide-react'

export default function SiteHeader({ links, ctaLabel, ctaHref }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/">
          <span className="brand-mark">Prime</span>
          <span className="brand-text">Drive</span>
        </Link>

        <button
          type="button"
          className="mobile-toggle"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((currentValue) => !currentValue)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link">
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href={ctaHref} className="nav-cta">
          {ctaLabel}
          <ChevronRight size={16} />
        </Link>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.nav
            className="mobile-panel"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.2 }}
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="mobile-link"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href={ctaHref} className="mobile-link mobile-link-accent" onClick={() => setIsOpen(false)}>
              {ctaLabel}
            </Link>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}