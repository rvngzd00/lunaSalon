import { useState, useRef, useLayoutEffect } from 'react'
import { gsap } from 'gsap'

import { useSite, useReduced } from '../hooks/useSite'
import steps from '../data/generated/treatment-steps.json'
import { Art, Consult } from '../components/Common'

export default function Journey({ id }) {
  const { t, lang } = useSite(),
    [active, set] = useState(0),
    root = useRef(),
    reduced = useReduced()
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add(
      '(min-width:768px) and (prefers-reduced-motion:no-preference)',
      () => {
        let mounted = true,
          resize,
          scope
        import('gsap/ScrollTrigger')
          .then(({ ScrollTrigger }) => {
            if (!mounted) return
            gsap.registerPlugin(ScrollTrigger)
            scope = gsap.context(() => {
              root.current.querySelectorAll('.steps>div').forEach((trigger, i) =>
                ScrollTrigger.create({
                  trigger,
                  start: 'top 60%',
                  end: 'bottom 60%',
                  onEnter: () => set(i),
                  onEnterBack: () => set(i),
                }),
              )
            }, root)
            resize = new ResizeObserver(() => ScrollTrigger.refresh())
            resize.observe(root.current)
            document.fonts.ready.then(() => {
              if (mounted) ScrollTrigger.refresh()
            })
          })
          .catch(() => {
            /* Direct step buttons stay available offline. */
          })
        return () => {
          mounted = false
          resize?.disconnect()
          scope?.revert()
        }
      },
      root,
    )
    return () => media.revert()
  }, [lang])
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(
      () => gsap.from('.journeyvisual img', { opacity: 0.2, y: 10, duration: 0.35 }),
      root,
    )
    return () => ctx.revert()
  }, [active, reduced])
  return (
    <section className="journey" ref={root} id="journey">
      <div className="wrap pad split">
        <div className="journeyvisual">
          <p className="eyebrow">Luna Studio Riga</p>
          <h2>{t('journey.title')}</h2>
          <Art id={steps[active].assetId} loading="lazy" alt={t(steps[active].titleKey)} />
        </div>
        <div className="steps">
          {steps.map((s, i) => (
            <div key={s.id}>
              <button aria-current={active === i ? 'step' : undefined} onClick={() => set(i)}>
                <span aria-hidden="true" />
                {t(s.titleKey)}
              </button>
              <p>{t(s.bodyKey)}</p>
            </div>
          ))}
          <Consult id={id} />
        </div>
      </div>
    </section>
  )
}
