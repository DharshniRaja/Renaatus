import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const initPageAnimations = (scope) => {
  if (!scope || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null

  const ctx = gsap.context(() => {
    gsap.utils.toArray('[data-reveal]').forEach((element) => {
      gsap.fromTo(
        element,
        { autoAlpha: 0, y: 54 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        },
      )
    })

    gsap.utils.toArray('[data-image-reveal]').forEach((element) => {
      gsap.fromTo(
        element,
        { clipPath: 'inset(0 100% 0 0)', scale: 1.08 },
        {
          clipPath: 'inset(0 0% 0 0)',
          scale: 1,
          duration: 1.35,
          ease: 'power4.inOut',
          immediateRender: false,
          scrollTrigger: { trigger: element, start: 'top 83%', once: true },
        },
      )
    })

    gsap.utils.toArray('[data-parallax]').forEach((element) => {
      gsap.fromTo(
        element,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: element.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        },
      )
    })

    gsap.utils.toArray('[data-counter]').forEach((element) => {
      const target = Number(element.dataset.counter)
      const suffix = element.dataset.suffix || ''
      const decimals = Number(element.dataset.decimals || 0)
      const state = { value: 0 }
      gsap.to(state, {
        value: target,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 90%', once: true },
        onUpdate: () => {
          element.textContent = `${state.value.toLocaleString(undefined, {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          })}${suffix}`
        },
      })
    })

    gsap.utils.toArray('[data-timeline]').forEach((element) => {
      gsap.fromTo(
        element,
        { autoAlpha: 0, x: -28 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.85,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: { trigger: element, start: 'top 86%', once: true },
        },
      )
    })

    gsap.utils.toArray('[data-timeline-line]').forEach((element) => {
      gsap.fromTo(
        element,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.6,
          ease: 'power3.inOut',
          immediateRender: false,
          scrollTrigger: {
            trigger: element.parentElement,
            start: 'top 72%',
            end: 'bottom 55%',
            scrub: 1,
          },
        },
      )
    })

    gsap.utils.toArray('[data-progress]').forEach((element) => {
      gsap.fromTo(
        element,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: element,
            start: 'top 92%',
            once: true,
          },
        },
      )
    })
  }, scope)

  requestAnimationFrame(() => ScrollTrigger.refresh())

  return ctx
}

export const initHeroAnimation = (scope) => {
  if (!scope || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null

  const ctx = gsap.context(() => {
    gsap.from('[data-hero-item]', {
      autoAlpha: 0,
      y: 45,
      stagger: 0.13,
      duration: 1.15,
      delay: 1.35,
      ease: 'power4.out',
      immediateRender: false,
    })

    gsap.to('[data-hero-media]', {
      scale: 1.08,
      duration: 14,
      ease: 'none',
      repeat: -1,
      yoyo: true,
    })

    gsap.fromTo(
      '[data-gold-line]',
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.4,
        delay: 1.8,
        ease: 'power3.out',
        immediateRender: false,
      },
    )
  }, scope)

  return ctx
}

export const initProjectDetailAnimation = (scope) => {
  if (!scope || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null

  const ctx = gsap.context(() => {
    gsap.fromTo(
      '[data-project-hero]',
      { clipPath: 'inset(0 100% 0 0)' },
      {
        clipPath: 'inset(0 0% 0 0)',
        duration: 1.15,
        ease: 'power4.inOut',
        immediateRender: false,
      },
    )
    gsap.fromTo(
      '[data-project-meta]',
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        delay: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
      },
    )
    gsap.fromTo(
      '[data-project-title]',
      { autoAlpha: 0, y: 64 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        delay: 0.7,
        ease: 'power4.out',
        immediateRender: false,
      },
    )
    gsap.fromTo(
      '[data-project-word]',
      { autoAlpha: 0, y: 54 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.85,
        delay: 0.65,
        stagger: 0.07,
        ease: 'power4.out',
        immediateRender: false,
      },
    )
    gsap.fromTo(
      '[data-project-overview-image]',
      { clipPath: 'inset(0 100% 0 0)', scale: 1.08 },
      {
        clipPath: 'inset(0 0% 0 0)',
        scale: 1,
        duration: 1.35,
        ease: 'power4.inOut',
        immediateRender: false,
        scrollTrigger: {
          trigger: '[data-project-overview-image]',
          start: 'top 82%',
          once: true,
        },
      },
    )
    gsap.fromTo(
      '[data-project-overview-copy]',
      { autoAlpha: 0, y: 36 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '[data-project-overview-copy]',
          start: 'top 88%',
          once: true,
        },
      },
    )
    gsap.fromTo(
      '[data-project-meta-row]',
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '[data-project-meta-row]',
          start: 'top 90%',
          once: true,
        },
      },
    )
  }, scope)

  return ctx
}

export const transitionTo = (navigate, to) => {
  const overlay = document.querySelector('.project-transition')
  if (!overlay) {
    navigate(to)
    return
  }

  gsap.killTweensOf(overlay)
  gsap.set(overlay, {
    display: 'grid',
    scaleY: 0,
    transformOrigin: 'bottom',
  })
  gsap.timeline({
    onComplete: () => {
      gsap.set(overlay, { display: 'none' })
    },
  })
    .to(overlay, {
      scaleY: 1,
      duration: 0.42,
      ease: 'power3.inOut',
    })
    .call(() => navigate(to))
    .set(overlay, { transformOrigin: 'top' })
    .to(overlay, {
      scaleY: 0,
      duration: 0.55,
      ease: 'power3.inOut',
    })
}

export const initHorizontalProjects = (scope) => {
  if (
    !scope ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    window.matchMedia('(pointer: coarse)').matches
  ) return null

  const track = scope.querySelector('[data-project-track]')
  if (!track) return null

  const cleanupListeners = []
  const ctx = gsap.context(() => {
    const cards = gsap.utils.toArray(track.querySelectorAll('.project-card'))
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
    gsap.fromTo(
      track,
      { x: 0 },
      {
        x: () => -distance(),
        ease: 'none',
        immediateRender: false,
        scrollTrigger: {
          trigger: scope,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          invalidateOnRefresh: true,
        },
      },
    )

    const moveCards = (event) => {
      const rect = scope.getBoundingClientRect()
      const normalizedX = ((event.clientX - rect.left) / rect.width) * 2 - 1
      const normalizedY = ((event.clientY - rect.top) / rect.height) * 2 - 1

      cards.forEach((card, index) => {
        const depth = 1 + index * 0.12
        gsap.to(card, {
          x: normalizedX * 16 * depth,
          y: normalizedY * 7 * depth,
          duration: 0.72,
          delay: index * 0.018,
          ease: 'power3.out',
          overwrite: 'auto',
        })
      })
    }

    const resetCards = () => {
      gsap.to(cards, {
        x: 0,
        y: 0,
        duration: 0.85,
        stagger: 0.025,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    }

    scope.addEventListener('mousemove', moveCards)
    scope.addEventListener('mouseleave', resetCards)
    cleanupListeners.push(() => {
      scope.removeEventListener('mousemove', moveCards)
      scope.removeEventListener('mouseleave', resetCards)
    })
  }, scope)

  return {
    revert() {
      ctx.revert()
      cleanupListeners.forEach((cleanup) => cleanup())
    },
  }
}

export { gsap, ScrollTrigger }
