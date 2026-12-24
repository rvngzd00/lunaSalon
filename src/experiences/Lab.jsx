import { useState, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useSite, useReduced } from '../hooks/useSite'
import { Art, Consult } from '../components/Common'
import anatomy from '../data/generated/skin.svg?raw'

const layers = ['epidermis', 'dermis', 'subcutis', 'follicle', 'sebaceous']
function AnatomyLab() {
  const { t } = useSite(),
    [active, set] = useState(null)
  const choose = (id) => set(active === id ? null : id)
  // Only inject groups from the checksum-verified, allowlisted build asset.
  const diagram = anatomy.replace(
    /<g id="(\w+)">/g,
    (_, id) =>
      '<g id="' +
      id +
      '" class="' +
      (!active ? '' : active === id ? 'layer-active' : 'layer-muted') +
      '">',
  )
  return (
    <section className="paper" id="lab">
      <div className="wrap pad feature">
        <div className="intro">
          <p className="eyebrow">{t('lab.note')}</p>
          <h2>{t('lab.title')}</h2>
          <p>{t('layers')}</p>
        </div>
        <div
          className="svgdiagram visual"
          data-selection={active}
          role="img"
          aria-label={t('lab.title')}
          onClick={(e) => {
            const id = e.target.closest('g[id]')?.id
            if (layers.includes(id)) choose(id)
            else if (e.target.matches('svg>path')) choose('epidermis')
          }}
          dangerouslySetInnerHTML={{ __html: diagram }}
        />
        <div className="controls layerbuttons">
          {layers.map((id) => (
            <button
              key={id}
              data-testid={'layer-' + id}
              aria-pressed={active === id}
              onClick={() => choose(id)}
            >
              {t('lab.' + id)}
            </button>
          ))}
          <button className="textlink" onClick={() => set(null)}>
            {t('cta.reset')}
          </button>
        </div>
      </div>
    </section>
  )
}
function LaserStory() {
  const { t } = useSite(),
    reduced = useReduced(),
    [active, set] = useState(0),
    [playing, play] = useState(false),
    root = useRef(),
    timeline = useRef()
  useLayoutEffect(() => {
    play(false)
    if (reduced) return
    const ctx = gsap.context(() => {
      const tl = (timeline.current = gsap.timeline({ paused: true, onComplete: () => play(false) }))
      for (let i = 0; i < 4; i++) tl.call(() => set(i), null, i * 2)
      tl.fromTo('.pulse', { opacity: 0 }, { opacity: 1, duration: 0.6 }, 2)
        .fromTo('.target', { opacity: 0 }, { opacity: 1, duration: 0.45 }, 2.6)
        .to('.pulse', { opacity: 0, duration: 0.6 }, 4)
        .to('.target', { opacity: 0, duration: 0.55 }, 5.45)
        .to({}, { duration: 0.3 }, 6)
    }, root)
    function pause() {
      timeline.current.pause()
      play(false)
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) pause()
    })
    observer.observe(root.current)
    const hide = () => {
      if (document.hidden) pause()
    }
    document.addEventListener('visibilitychange', hide)
    return () => {
      ctx.revert()
      observer.disconnect()
      document.removeEventListener('visibilitychange', hide)
    }
  }, [reduced])
  function step(i) {
    play(false)
    if (!reduced) timeline.current.pause().seek(i * 2 + 0.95)
    set(i)
  }
  function toggle(replay) {
    const tl = timeline.current
    if (replay || tl.progress() === 1) {
      set(0)
      tl.restart()
      play(true)
    } else {
      tl.paused(playing)
      play(!playing)
    }
  }
  return (
    <section ref={root} id="story">
      <div className="wrap pad feature">
        <div className="intro">
          <p className="eyebrow">{t('group.laser')}</p>
          <h2>{t('laser.story.title')}</h2>
        </div>
        <div className={'visual laserart stage' + active}>
          <Art id="anatomy" alt={t('lab.note')} />
          <Art id="laser-pulse" className="pulse" />
          <span className="target" />
          <button className="follicle" aria-label={t('lab.follicle')} onClick={() => step(0)} />
        </div>
        <div className="controls">
          <div className="switch">
            {[0, 1, 2, 3].map((i) => (
              <button
                key={i}
                aria-label={t('step') + ' ' + (i + 1)}
                aria-pressed={active === i}
                onClick={() => step(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <p aria-live="polite">{t('laser.story.' + (active + 1))}</p>
          <div className="links">
            {!reduced && (
              <button className="textlink" data-testid="play" onClick={() => toggle(false)}>
                {t(playing ? 'cta.pause' : 'cta.play')}
              </button>
            )}
            <button
              data-testid="replay"
              className="textlink"
              onClick={() => (reduced ? step(0) : toggle(true))}
            >
              {t(reduced ? 'cta.reset' : 'cta.replay')}
            </button>
            <Consult id="laser" />
          </div>
        </div>
      </div>
    </section>
  )
}
export default function Lab() {
  return (
    <>
      <AnatomyLab />
      <LaserStory />
    </>
  )
}
