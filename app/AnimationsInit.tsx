'use client'
import { useEffect } from 'react'

export default function AnimationsInit() {
  useEffect(() => {
    const cleanups: (() => void)[] = [
      ...initScrollReveal(),
      ...initCounters(),
      initScrollProgress(),
      initHeaderScroll(),
      initMobileNav(),
      initScrollSpy(),
    ]
    return () => cleanups.forEach(fn => fn())
  }, [])

  return null
}

function initScrollReveal(): (() => void)[] {
  const staggered = [
    '.matter-card', '.intro-stat', '.tier-card', '.scope-cat',
    '.transparency-card', '.contact-card', '.pylee-cred', '.path-item',
  ]
  const singles = [
    '.tagline-inner', '.split-section figure', '.pylee-portrait-wrap',
    '.pylee-quote', '.pylee-dedication', '.bank-card', '.legacy-list',
    '.scope-total-badge', '.scope-details', '.tiers-intro', '.tier-note', '.footer-top',
  ]

  staggered.forEach(sel => {
    const parents = new Map<Element, Element[]>()
    document.querySelectorAll(sel).forEach(el => {
      const p = el.parentElement!
      if (!parents.has(p)) parents.set(p, [])
      parents.get(p)!.push(el)
    })
    parents.forEach(children => {
      children.forEach((el, i) => {
        el.classList.add('reveal')
        ;(el as HTMLElement).style.setProperty('--reveal-delay', `${i * 90}ms`)
      })
    })
  })

  singles.forEach(sel => document.querySelectorAll(sel).forEach(el => el.classList.add('reveal')))

  document.querySelectorAll('.section-kicker').forEach(el => el.classList.add('reveal', 'reveal-left'))
  document.querySelectorAll('h2:not(#hero-title)').forEach(el => el.classList.add('reveal', 'reveal-up-md'))

  const observer = new IntersectionObserver(
    entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed')
        observer.unobserve(entry.target)
      }
    }),
    { threshold: 0.1, rootMargin: '0px 0px -48px 0px' }
  )

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
  return [() => observer.disconnect()]
}

function initCounters(): (() => void)[] {
  const DURATION = 1800
  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

  function animateCounter(el: Element) {
    const raw = el.textContent?.trim() ?? ''
    const m = raw.match(/^([#₹]?)([\d,]+(?:\.\d+)?)([L+K]*)$/)
    if (!m || m[1] === '#') return
    const [, prefix, numStr, suffix] = m
    const target = parseFloat(numStr.replace(/,/g, ''))
    if (!isFinite(target) || target === 0) return
    const isDecimal = numStr.includes('.')
    const decimals = isDecimal ? numStr.split('.')[1].length : 0
    const start = performance.now()
    function tick(now: number) {
      const t = Math.min((now - start) / DURATION, 1)
      const val = target * easeOutCubic(t)
      el.textContent = `${prefix}${isDecimal ? val.toFixed(decimals) : Math.round(val).toLocaleString('en-IN')}${suffix}`
      if (t < 1) requestAnimationFrame(tick)
      else el.textContent = raw
    }
    requestAnimationFrame(tick)
  }

  const obs = new IntersectionObserver(
    entries => entries.forEach(entry => {
      if (entry.isIntersecting) { animateCounter(entry.target); obs.unobserve(entry.target) }
    }),
    { threshold: 0.6 }
  )
  document.querySelectorAll('.stat-number').forEach(el => obs.observe(el))
  return [() => obs.disconnect()]
}

function initScrollProgress(): () => void {
  const bar = document.createElement('div')
  bar.className = 'scroll-progress'
  bar.setAttribute('aria-hidden', 'true')
  document.body.prepend(bar)

  const update = () => {
    const total = document.documentElement.scrollHeight - window.innerHeight
    bar.style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`
  }

  window.addEventListener('scroll', update, { passive: true })
  update()
  return () => { window.removeEventListener('scroll', update); bar.remove() }
}

function initHeaderScroll(): () => void {
  const header = document.querySelector('.site-header')
  if (!header) return () => {}
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 80)
  window.addEventListener('scroll', onScroll, { passive: true })
  return () => window.removeEventListener('scroll', onScroll)
}

function initMobileNav(): () => void {
  const header = document.querySelector('.site-header')
  const toggle = document.querySelector('.nav-toggle')
  const nav = document.querySelector('#site-nav')
  if (!header || !toggle || !nav) return () => {}

  const isOpen = () => header.classList.contains('nav-open')
  const open = () => { header.classList.add('nav-open'); toggle.setAttribute('aria-expanded', 'true'); toggle.setAttribute('aria-label', 'Close navigation menu') }
  const close = () => { header.classList.remove('nav-open'); toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open navigation menu') }

  const onToggle = () => isOpen() ? close() : open()
  toggle.addEventListener('click', onToggle)

  const links = Array.from(nav.querySelectorAll('a'))
  links.forEach(link => link.addEventListener('click', close))

  const onKeydown = (e: Event) => { if ((e as KeyboardEvent).key === 'Escape' && isOpen()) close() }
  const onDocClick = (e: Event) => { if (isOpen() && !header.contains(e.target as Node)) close() }
  document.addEventListener('keydown', onKeydown)
  document.addEventListener('click', onDocClick)

  return () => {
    toggle.removeEventListener('click', onToggle)
    links.forEach(link => link.removeEventListener('click', close))
    document.removeEventListener('keydown', onKeydown)
    document.removeEventListener('click', onDocClick)
  }
}

function initScrollSpy(): () => void {
  const ids = ['scope', 'tiers', 'transparency', 'contact']
  const links = ids.map(id => document.querySelector(`.site-header nav a[href="#${id}"]`))
  const sections = ids.map(id => document.getElementById(id))

  const update = () => {
    const threshold = window.scrollY + 100
    let current = -1
    sections.forEach((el, i) => { if (el && el.offsetTop <= threshold) current = i })
    links.forEach((link, i) => link?.classList.toggle('nav-active', i === current))
  }

  window.addEventListener('scroll', update, { passive: true })
  update()
  return () => window.removeEventListener('scroll', update)
}
