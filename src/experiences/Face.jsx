import { useState, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useReduced, useSite } from '../hooks/useSite'
import hot from '../data/generated/face-hotspots.json'
import { Art, Consult, ServiceLink, Go } from '../components/Common'

export function FaceExplorer({ compact = false }) {
  const { lang, t } = useSite(),
    [item, set] = useState(null)
  const root = useRef(),
    last = useRef(),
    reduced = useReduced()
  function reset() {
    set(null)
    last.current?.focus()
  }
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(
      () =>
        gsap.to('.canvas', {
          transformOrigin: item ? item.x * 100 + '% ' + item.y * 100 + '%' : 'center',
          scale: item ? 1.16 : 1,
          duration: 0.65,
          ease: 'power3.out',
        }),
      root,
    )
    return () => ctx.revert()
  }, [item, reduced])
  return (
    <section
      ref={root}
      id="face"
      className="facialhome"
      onKeyDown={(e) => {
        if (item && e.key === 'Escape') reset()
      }}
    >
      <div className="feature wrap pad">
        <div className="intro">
          <p className="eyebrow">MEDER Beauty Science</p>
          <h2>{t('face.title')}</h2>
          <p>{t('face.note')}</p>
        </div>
        <div className="visual facepicture">
          <div className="canvas">
            <Art id="face" alt={t('a11y.portrait')} />
            {hot.map((h) => (
              <button
                key={h.id}
                data-testid={'hot-' + h.id}
                className="hotspot"
                style={{ left: h.x * 100 + '%', top: h.y * 100 + '%' }}
                aria-label={h.label[lang]}
                aria-pressed={item === h}
                onClick={(e) => {
                  last.current = e.currentTarget
                  set(h)
                }}
              />
            ))}
          </div>
        </div>
        <div className="controls facedetail">
          <p>{t('face.help')}</p>
          <div aria-live="polite">
            {item && (
              <div className="detail" key={item.id}>
                <Art id={item.id} alt={item.label[lang]} />
                <div>
                  <h3>{item.label[lang]}</h3>
                  <p>{t('face.' + item.id)}</p>
                  <ServiceLink id={item.serviceExample} />
                </div>
              </div>
            )}
          </div>
          <div className="links">
            {compact ? (
              <ServiceLink id="meder" />
            ) : (
              <Go to="/services/meder#care">{t('topics')}</Go>
            )}
            {item && (
              <button onClick={reset} className="textlink">
                {t('cta.reset')}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
export function FacialCare() {
  const { t, lang } = useSite(),
    [active, set] = useState(hot[0])
  const id = active.serviceExample
  return (
    <section id="care" className="paper">
      <div className="wrap pad split">
        <div>
          <p className="eyebrow">MEDER Beauty Science</p>
          <h2>{t('facial.title')}</h2>
          <p>{t('facial.note')}</p>
          <div className="switch topicbuttons">
            {hot.map((h) => (
              <button key={h.id} aria-pressed={active === h} onClick={() => set(h)}>
                {t('service.' + h.serviceExample + '.name')}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <div key={id} className="topicdetail">
              <h3>{t('service.' + id + '.name')}</h3>
              <p>{t('service.' + id + '.description')}</p>
              <div className="links">
                <Consult id={id} label="cta.price" />
                <ServiceLink id={id}>{t('explore')}</ServiceLink>
              </div>
            </div>
          </div>
        </div>
        <figure className="still">
          <Art id="drop" alt={t('serum')} />
          <Art key={id} id={active.id} alt={active.label[lang]} />
          <figcaption>{t('serum')}</figcaption>
        </figure>
      </div>
    </section>
  )
}
