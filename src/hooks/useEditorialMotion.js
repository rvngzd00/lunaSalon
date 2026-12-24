import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'

// Only animate elements entering from below. Deep links and restored scroll
// positions keep their content immediately visible.
export function useEditorialMotion(root) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion:no-preference)', () => {
      let mounted = true,
        scope
      import('gsap/ScrollTrigger')
        .then(({ ScrollTrigger }) => {
          if (!mounted) return
          gsap.registerPlugin(ScrollTrigger)
          scope = gsap.context(() => {
            const find = gsap.utils.selector(root)
            for (const node of find('.discovertabs, .intro, .faq h2, .band h2')) {
              if (node.getBoundingClientRect().top < innerHeight) continue
              gsap.from(node, {
                y: 22,
                opacity: 0.35,
                ease: 'power3.out',
                duration: 0.78,
                immediateRender: false,
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: node,
                  start: 'top 94%',
                  once: true,
                },
              })
            }
            const portrait = find('.portrait')[0]
            if (portrait)
              gsap.to(portrait, {
                yPercent: 9,
                ease: 'none',
                scrollTrigger: {
                  trigger: find('.hero')[0],
                  start: 'top top',
                  end: 'bottom top',
                  scrub: 0.6,
                },
              })
          }, root)
        })
        .catch(() => {
          /* The page remains available without scroll animation. */
        })
      return () => {
        mounted = false
        scope?.revert()
      }
    })
    return () => media.revert()
  }, [root])
}
