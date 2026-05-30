'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'

const slides = [
  {
    name: 'Fruit Bowl',
    tag: 'Fresh & Juicy',
    desc: 'Colorful mixed fruits bursting with natural sweetness and vitamins.',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1600&h=900&fit=crop&q=85',
  },
  {
    name: 'Satvik Plate',
    tag: 'Pure & Traditional',
    desc: 'A simple, pure Indian satvik meal — light, wholesome, and balanced.',
    img: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=1600&h=900&fit=crop&q=85',
  },
  {
    name: 'Protein Salad',
    tag: 'Power Packed',
    desc: 'Greens, chickpeas, tofu, and beans — protein-rich and utterly fresh.',
    img: 'https://images.unsplash.com/photo-1540914124281-342587941389?w=1600&h=900&fit=crop&q=85',
  },
  {
    name: 'Smoothie Bowl',
    tag: 'Berry Bliss',
    desc: 'Aesthetic berry smoothie bowl topped with granola, seeds, and fruit.',
    img: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=1600&h=900&fit=crop&q=85',
  },
  {
    name: 'Energy Bowl',
    tag: 'Fuel Your Day',
    desc: 'Oats, nuts, chia seeds, banana — the ultimate morning energy boost.',
    img: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=1600&h=900&fit=crop&q=85',
  },
]

/* eslint-disable @next/next/no-img-element */

export default function LandingPage() {
  const [current, setCurrent] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const slidesRef = useRef<(HTMLDivElement | null)[]>([])
  const overlayRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const isTransitioning = useRef(false)
  const currentRef = useRef(current)

  const goTo = useCallback((idx: number) => {
    if (isTransitioning.current || idx === currentRef.current) return
    isTransitioning.current = true
    const next = idx
    const prev = currentRef.current

    const prevEl = slidesRef.current[prev]
    const nextEl = slidesRef.current[next]

    if (!prevEl || !nextEl) {
      isTransitioning.current = false
      return
    }

    const direction = next > prev ? 1 : -1

    gsap.to(prevEl, {
      rotationY: direction * -90,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.inOut',
    })

    gsap.set(nextEl, {
      rotationY: direction * 90,
      opacity: 0,
      display: 'block',
    })

    gsap.to(nextEl, {
      rotationY: 0,
      opacity: 1,
      duration: 0.7,
      ease: 'power3.inOut',
      delay: 0.15,
      onComplete: () => {
        gsap.set(prevEl, { display: 'none' })
        setCurrent(next)
        isTransitioning.current = false
      },
    })
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        Array.from(navRef.current?.children ?? []),
        { y: -30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 }
      )

      gsap.fromTo(
        overlayRef.current?.children ?? [],
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, delay: 0.4 }
      )
    }, containerRef)

    const first = slidesRef.current[0]
    if (first) {
      gsap.set(first, { display: 'block', opacity: 1, rotationY: 0 })
    }
    for (let i = 1; i < slides.length; i++) {
      const el = slidesRef.current[i]
      if (el) gsap.set(el, { display: 'none', opacity: 0 })
    }

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    currentRef.current = current
  }, [current])

  useEffect(() => {
    timerRef.current = setInterval(() => {
      goTo((currentRef.current + 1) % slides.length)
    }, 3000)

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [goTo])

  return (
    <div ref={containerRef} className="relative h-screen w-full overflow-hidden bg-black font-sans">
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          ref={(el) => { slidesRef.current[i] = el }}
          className="absolute inset-0 h-full w-full"
          style={{ perspective: 1200, backfaceVisibility: 'hidden' }}
        >
          <div className="relative h-full w-full overflow-hidden">
            <img
              src={slide.img}
              alt={slide.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
          </div>
        </div>
      ))}

      {/* Organic blobs overlay */}
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <div className="absolute -top-32 -left-32 h-96 w-96 animate-pulse rounded-full bg-green-500/10 blur-3xl" style={{ animationDuration: '6s' }} />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 animate-pulse rounded-full bg-emerald-500/10 blur-3xl" style={{ animationDuration: '8s' }} />
      </div>

      {/* Navbar */}
      <nav
        ref={navRef}
        className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-6 py-5 sm:px-10"
      >
        <div className="flex items-center gap-2">
          <span className="text-3xl">✦</span>
          <span className="text-xl font-bold tracking-tight text-white">NutriSense</span>
        </div>
        <div className="hidden items-center gap-8 text-sm font-medium text-white/70 md:flex">
          {['Home', 'Menu', 'Specialties', 'About', 'Contact'].map((item) => (
            <a key={item} href="#" className="relative group">
              {item}
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-green-400 transition-all group-hover:w-full" />
            </a>
          ))}
        </div>
        <a
          href="/analyze"
          className="rounded-full bg-green-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-green-500/30 hover:bg-green-400 transition-all hover:shadow-xl hover:-translate-y-0.5"
        >
          Get Started
        </a>
      </nav>

      {/* Slide content overlay */}
      <div
        ref={overlayRef}
        className="absolute bottom-0 left-0 right-0 z-10 p-8 sm:p-16 md:p-24"
      >
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-green-300 backdrop-blur-sm mb-4">
            <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
            {slides[current].tag}
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl [text-shadow:_0_2px_20px_rgba(0,0,0,0.3)]">
            {slides[current].name}
          </h1>
          <p className="mt-3 max-w-md text-base text-white/70 sm:text-lg">
            {slides[current].desc}
          </p>
          <div className="mt-8 flex gap-4">
            <a
              href="/analyze"
              className="rounded-2xl bg-green-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-green-500/30 hover:bg-green-400 transition-all hover:shadow-xl hover:-translate-y-0.5"
            >
              ✦ Analyze Meal
            </a>
            <a
              href="/dashboard"
              className="rounded-2xl border border-white/20 bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-all"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Dots */}
        <div className="mt-12 flex gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === current ? 'w-12 bg-green-400' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Slide counter */}
      <div className="absolute right-8 top-1/2 z-10 -translate-y-1/2 hidden md:block">
        <div className="flex flex-col items-center gap-4">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-3 w-3 rounded-full border transition-all duration-500 ${
                i === current
                  ? 'border-green-400 bg-green-400 scale-125'
                  : 'border-white/30 bg-transparent hover:border-white/60'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Side labels */}
      <div className="absolute right-16 top-1/2 z-10 -translate-y-1/2 hidden lg:block text-right">
        <p className="text-[10px] font-medium tracking-[0.2em] text-white/40 uppercase">
          {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </p>
        <p className="mt-2 text-xs font-semibold text-white/60">{slides[current].name}</p>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black/40 to-transparent pointer-events-none z-[1]" />
    </div>
  )
}
