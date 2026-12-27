import { type MouseEvent, useEffect, useId, useState } from 'react'
import { site } from '../config/site'
import { copy, nav, scenes } from '../content/de'

function jumpTo(href: string) {
  const id = href.slice(1)
  const node = document.getElementById(id)
  if (!node) return
  const header = document.querySelector('.site-header')
  const headerHeight = header?.getBoundingClientRect().height ?? 72
  const mobile = window.matchMedia('(max-width: 960px)').matches
  const target = mobile || id === 'auftakt' ? node : (node.querySelector('.scene-panel') ?? node)
  const offset = id === 'auftakt' ? 0 : headerHeight + (mobile ? 8 : 18)
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset)
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
  history.replaceState(null, '', href)
}

type SiteHeaderProps = {
  activeScene: string
}

export function SiteHeader({ activeScene }: SiteHeaderProps) {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const activeMeta = scenes.find((scene) => scene.id === activeScene) ?? scenes[0]

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }
      if (!open || event.key !== 'Tab') return
      const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle')
      const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.mobile-nav a'))
      const items = [toggle, ...links].filter((item): item is HTMLButtonElement | HTMLAnchorElement => Boolean(item))
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (event.shiftKey && active === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
    const main = document.getElementById('inhalt')
    const skip = document.querySelector('.skip-link')
    if (open) {
      main?.setAttribute('inert', '')
      skip?.setAttribute('inert', '')
    } else {
      main?.removeAttribute('inert')
      skip?.removeAttribute('inert')
    }
    if (open) {
      const firstLink = document.querySelector<HTMLAnchorElement>('.mobile-nav a')
      firstLink?.focus()
    }
    return () => {
      document.body.classList.remove('nav-open')
      main?.removeAttribute('inert')
      skip?.removeAttribute('inert')
    }
  }, [open])

  return (
    <header className="site-header">
      <a
        className="brand"
        href="#auftakt"
        onClick={(event: MouseEvent<HTMLAnchorElement>) => {
          event.preventDefault()
          setOpen(false)
          jumpTo('#auftakt')
        }}
      >
        <span className="brand-mark" aria-hidden="true" />
        <span className="brand-name">{site.name}</span>
      </a>

      <p className="timecode" aria-hidden="true">
        <span>{activeMeta.index}</span>
        <span>{activeMeta.label}</span>
        <span>{activeMeta.place}</span>
      </p>

      <nav className="site-nav" aria-label="Szenen">
        {nav.map((item) => {
          const id = item.href.slice(1)
          return (
            <a
              key={item.href}
              href={item.href}
              aria-current={activeScene === id ? 'true' : undefined}
              onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                event.preventDefault()
                jumpTo(item.href)
              }}
            >
              {item.label}
            </a>
          )
        })}
      </nav>

      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? copy.menuClose : copy.menuOpen}
      </button>

      <div className={`mobile-nav${open ? ' is-open' : ''}`} id={menuId} hidden={!open}>
        <nav aria-label="Szenen mobil">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                event.preventDefault()
                setOpen(false)
                window.requestAnimationFrame(() => jumpTo(item.href))
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
