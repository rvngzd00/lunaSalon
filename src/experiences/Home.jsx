import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useSite } from '../hooks/useSite'
import { Arrow, Art, assets, Go, ServiceLink, StudioBand, FAQ } from '../components/Common'
import { useEditorialMotion } from '../hooks/useEditorialMotion'
import { BodyMap } from './BodyMap'
import { FaceExplorer } from './Face'
import Journey from './Journey'

const chapters = [
  ['ritual', 'meder', 'facial'],
  ['precision', 'laser', 'laser'],
  ['wax', 'waxing', 'waxing'],
  ['release', 'classic-massage', 'massage'],
]

function Hero() {
  const { t, lang } = useSite()
  const stage = useRef(),
    touch = useRef()
  const [ready, warm] = useState(false)
  const [index, set] = useState(0)
  const [image, service, group] = chapters[index]
  const moveBy = (delta) => set((i) => (i + delta + chapters.length) % chapters.length)
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add(
      '(prefers-reduced-motion:no-preference)',
      () => {
        gsap.from('.herocopy > *', {
          opacity: 0,
          y: 22,
          stagger: 0.09,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        })
      },
      stage,
    )
    media.add(
      '(min-width:768px) and (hover:hover) and (prefers-reduced-motion:no-preference)',
      () => {
        const el = stage.current
        const track = (selector, dx, dy) => {
          const node = el.querySelector(selector)
          const ease = (prop) => gsap.quickTo(node, prop, { duration: 1.15, ease: 'power3.out' })
          const x = ease('x'),
            y = ease('y')
          return (u, v) => {
            x(dx * u)
            y(dy * v)
          }
        }
        const light = track('.windowlight', 65, 35),
          background = track('.depth', 18, 10),
          photo = track('.camera', -7, -5)
        function move(e) {
          const rect = el.getBoundingClientRect()
          const x = e ? (2 * (e.clientX - rect.left)) / rect.width - 1 : 0
          const y = e ? (2 * (e.clientY - rect.top)) / rect.height - 1 : 0
          light(x, y)
          background(x, y)
          photo(x, y)
        }
        const leave = () => move()
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerleave', leave)
        return () => {
          el.removeEventListener('pointermove', move)
          el.removeEventListener('pointerleave', leave)
        }
      },
      stage,
    )
    return () => media.revert()
  }, [])
  const words = t('hero.title').split(' '),
    split = lang === 'lv' ? 1 : lang === 'en' ? 3 : 2
  return (
    <section
      className="hero"
      ref={stage}
      data-testid="hero"
      onTouchStart={(e) => {
        warm(true)
        touch.current = e.touches.length === 1 ? e.touches[0] : null
      }}
      onTouchEnd={(e) => {
        if (!touch.current) return
        const dx = e.changedTouches[0].clientX - touch.current.clientX
        const dy = e.changedTouches[0].clientY - touch.current.clientY
        if (Math.abs(dx) > 55 && Math.abs(dx) > 2 * Math.abs(dy)) moveBy(dx < 0 ? 1 : -1)
      }}
    >
      <div className="portrait" aria-hidden="true">
        <div className="camera">
          {chapters.map(
            ([name], i) =>
              (ready || i === 0 || i === index) && (
                <picture className={'heroimage' + (image === name ? ' current' : '')} key={name}>
                  <source media="(max-width:700px)" srcSet={assets[name + '-mobile'].url} />
                  <Art id={name} loading="eager" fetchPriority={i === 0 ? 'high' : 'low'} />
                </picture>
              ),
          )}
          <div
            className="depth"
            style={{
              backgroundImage: 'url(' + assets.ritual.url + ')',
              opacity: index === 0 ? 1 : 0,
            }}
          />
        </div>
        <div className="windowlight" />
      </div>
      <div className="wrap heroinner">
        <div className="herocopy">
          <p className="eyebrow">{t('hero.kicker')}</p>
          <h1>
            {words.slice(0, split).join(' ')} <i>{words.slice(split).join(' ')}</i>
          </h1>
          <p className="lead">{t('hero.subtitle')}</p>
          <Go className="button" to="#discover">
            {t('cta.explore')} <Arrow />
          </Go>
        </div>
      </div>
      <div
        className="wrap reel"
        onFocus={() => warm(true)}
        onPointerEnter={() => warm(true)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault()
            moveBy(e.key === 'ArrowRight' ? 1 : -1)
          }
        }}
        role="group"
        aria-label={t('campaign.notice')}
      >
        <div className="thumbs">
          {chapters.map(([name, , category], i) => (
            <button
              key={name}
              aria-label={t('group.' + category)}
              aria-pressed={i === index}
              onClick={() => set(i)}
            >
              <Art id={name + '-thumb'} />
            </button>
          ))}
        </div>
        <span className="rule" />
        <div aria-live="polite">
          <Go className="caption" to={'/services/' + service}>
            {t('group.' + group)}
          </Go>
        </div>
        <div className="transport">
          {[-1, 1].map((n) => (
            <button
              key={n}
              aria-label={t(n === 1 ? 'campaign.next' : 'campaign.prev')}
              onClick={() => moveBy(n)}
            >
              <Arrow />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
const choices = {
  smooth: ['wax-mobile', 'laser', 'waxing'],
  hydration: ['drop', 'hydration', 'meder'],
  sensitive: ['eye', 'sensitive'],
  relax: ['release-mobile', 'classic-massage', 'trigger-massage'],
}
export function Discovery() {
  const { t } = useSite(),
    [id, set] = useState('smooth')
  const [image, ...links] = choices[id]
  return (
    <section className="discovery pad" id="discover">
      <div className="wrap split">
        <div>
          <p className="eyebrow">{t('nav.services')}</p>
          <h2>{t('discovery.title')}</h2>
          <div className="discovertabs">
            {Object.keys(choices).map((g) => (
              <button key={g} aria-pressed={id === g} onClick={() => set(g)}>
                {t('discovery.' + g)}
                <span aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <div className="discoveryimage" aria-live="polite">
          <Art key={image} id={image} alt={t('concept')} />
          <div>
            <p>{t('intro.' + id)}</p>
            {links.map((s) => (
              <ServiceLink id={s} key={s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
export default function Home() {
  const root = useRef()
  useEditorialMotion(root)
  return (
    <div className="home" ref={root}>
      <Hero />
      <Discovery />
      <BodyMap compact />
      <FaceExplorer compact />
      <Journey />
      <StudioBand />
      <FAQ laser />
    </div>
  )
}
