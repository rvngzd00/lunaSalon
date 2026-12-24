import { useState } from 'react'
import { useSite } from '../hooks/useSite'
import { Art, Consult, ServiceLink } from '../components/Common'
import { zonesFor } from '../data/model'

// Coordinates are pixels in the two 627 x 1254 crops of figure.png.
// Each entry defines the focus point, paired markers and the photographic mask.
const frontCalves =
  'M217 863 Q225 879 278 865 C288 958 257 1044 261 1100 L222 1100 C219 1050 192 961 217 863Z M351 867 Q390 888 418 866 C450 956 418 1052 414 1100 L377 1100 C378 1032 347 980 351 867Z'
const backCalves =
  'M206 853 L279 853 C252 926 291 933 245 1110 L208 1110 C201 1050 173 961 206 853Z M340 853 L414 853 C444 978 419 1027 408 1110 L370 1110 C341 989 365 963 340 853Z'
const masks = {
  front: {
    underarms: [
      315,
      330,
      [
        [219, 323],
        [419, 323],
      ],
      'M190 299 Q213 273 244 305 L224 363 Q184 359 190 299Z M392 304 Q425 272 450 303 L447 354 Q416 379 392 304Z',
    ],
    bikini: [
      320,
      580,
      [[320, 580]],
      'M214 530 Q320 560 429 530 L437 568 Q378 573 321 638 Q264 577 207 566Z',
    ],
    'full-legs': [
      316,
      824,
      [
        [259, 759],
        [385, 759],
      ],
      'M203 607 Q245 571 313 632 L279 871 L219 871 Q223 803 203 729 Q190 667 203 607Z M326 632 Q393 577 441 607 Q451 680 426 767 Q417 798 419 871 L351 871Z ' +
        frontCalves,
    ],
    'lower-legs': [
      317,
      956,
      [
        [243, 957],
        [394, 957],
      ],
      frontCalves,
    ],
  },
  back: {
    'full-legs': [
      312,
      828,
      [
        [244, 760],
        [380, 760],
      ],
      'M189 645 Q243 666 307 646 L277 856 L206 856 Q209 790 189 720Z M319 646 Q380 658 437 645 L414 856 L340 856Z ' +
        backCalves,
    ],
    'lower-legs': [
      312,
      958,
      [
        [229, 960],
        [391, 960],
      ],
      backCalves,
    ],
    neck: [
      313,
      197,
      [[313, 197]],
      'M278 154 Q310 172 345 154 Q341 197 364 216 Q317 241 261 216 Q285 204 278 154Z',
    ],
    shoulders: [
      311,
      255,
      [
        [213, 261],
        [410, 261],
      ],
      'M165 290 Q165 242 232 232 L263 216 L301 236 Q220 251 197 306Z M325 236 L364 216 Q454 241 457 289 L429 306 Q402 255 325 236Z',
    ],
    back: [
      313,
      350,
      [[313, 350]],
      'M231 267 Q310 224 393 267 Q414 318 394 451 Q313 476 229 451 Q211 338 231 267Z',
    ],
  },
}

export function BodyMap({ initial = 'laser', compact = false }) {
  const { lang, t, draft, dispatch } = useSite()
  const massage = initial !== 'laser'
  const [view, setView] = useState(massage ? 'back' : 'front')
  const [type, setType] = useState(initial)
  const [zoom, setZoom] = useState('auto')
  const [hover, setHover] = useState(null)
  const areas = zonesFor(type)
  const active = areas.filter((z) => draft.zones.includes(z.id))
  const visible = areas.filter((z) => z.views.includes(view))
  const ordered = [...visible].sort(
    (a, b) => Number(b.id === 'full-legs') - Number(a.id === 'full-legs'),
  )
  const selected = visible.find((z) => z.id === draft.zones.at(-1))
  const [x, y] = masks[view][selected?.id] || [313, massage ? 280 : 610]
  const scale = zoom === 'detail' ? 1.85 : zoom === 'auto' && selected ? 1.25 : 1
  const top = massage ? 85 : 0,
    height = massage ? 520 : 1254
  function toggle(z) {
    setZoom('auto')
    setHover(null)
    dispatch({ id: type, zone: z.id })
  }
  return (
    <section className={massage ? 'massage' : 'laserintro'} id="areas">
      <div className="wrap pad feature" data-testid="body-map">
        <div className="intro">
          <p className="eyebrow">{t(massage ? 'group.massage' : 'group.laser')}</p>
          <h2>{t(massage ? 'massage.title' : 'body.title')}</h2>
          <p>{t(massage ? 'massage.note' : 'body.help')}</p>
        </div>
        <div className="mapstage visual">
          <div className="switch">
            {!massage &&
              ['front', 'back'].map((side) => (
                <button
                  key={side}
                  aria-pressed={view === side}
                  onClick={() => {
                    setView(side)
                    setZoom('auto')
                    setHover(null)
                  }}
                >
                  {t('body.' + side)}
                </button>
              ))}
            <button
              aria-pressed={zoom === 'detail'}
              onClick={() => setZoom(zoom === 'detail' ? 'overview' : 'detail')}
            >
              {t(zoom === 'detail' ? 'body.out' : 'body.zoom')}
            </button>
          </div>
          <div className="photostage">
            <div className="mapvisual" key={view} style={{ aspectRatio: '627 / ' + height }}>
              <div
                className="lens"
                style={{
                  transformOrigin: (x / 627) * 100 + '% ' + ((y - top) / height) * 100 + '%',
                  transform: 'scale(' + scale + ')',
                }}
              >
                <Art
                  id={'figure-' + view}
                  alt={t('a11y.body') + ' · ' + t('body.' + view)}
                  style={{ top: (-top / height) * 100 + '%' }}
                />
                <svg
                  aria-hidden="true"
                  viewBox={'0 ' + top + ' 627 ' + height}
                  onPointerLeave={() => setHover(null)}
                >
                  {ordered.map((z) => {
                    const [, , points, d] = masks[view][z.id]
                    const chosen = active.includes(z)
                    return (
                      <g
                        key={z.id}
                        className={
                          'zone' + (chosen ? ' selected' : '') + (hover === z.id ? ' lit' : '')
                        }
                        onPointerEnter={(e) => {
                          if (e.pointerType === 'mouse') setHover(z.id)
                        }}
                        onPointerLeave={() => setHover(null)}
                        onClick={() => toggle(z)}
                      >
                        <title>{z.label[lang]}</title>
                        <path className="tint" d={d} fillRule="nonzero" />
                        {points.map(([cx, cy], i) => (
                          <g
                            key={i}
                            transform={'translate(' + cx + ' ' + cy + ')'}
                            style={{ '--radius': 1 / scale }}
                          >
                            <circle
                              data-testid={!i ? 'path-' + z.id : undefined}
                              className={chosen ? 'selected' : ''}
                              r={massage ? 32 : 60}
                              fill="transparent"
                            />
                            <g className="pin">
                              <circle r={massage ? 15 : 31} />
                              <circle r={massage ? 4 : 9} />
                            </g>
                          </g>
                        ))}
                      </g>
                    )
                  })}
                </svg>
              </div>
            </div>
            {hover && <span className="tag">{t('zone.' + hover)}</span>}
          </div>
        </div>
        <div className="controls">
          {massage && (
            <div className="switch massagechoice">
              {['classic-massage', 'trigger-massage'].map((id) => (
                <button
                  key={id}
                  aria-pressed={type === id}
                  onClick={() => {
                    setType(id)
                    dispatch({ id })
                  }}
                >
                  {t('service.' + id + '.name')}
                </button>
              ))}
            </div>
          )}
          <div className="zonelist">
            {visible.map((z) => (
              <button
                key={z.id}
                data-testid={'zone-' + z.id}
                aria-pressed={active.includes(z)}
                onMouseEnter={() => setHover(z.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(z.id)}
                onBlur={() => setHover(null)}
                onClick={() => toggle(z)}
              >
                {z.label[lang]}
              </button>
            ))}
          </div>
          <div className="summary" aria-live="polite">
            {active.length ? (
              <div className="arearesult" key={draft.zones.join('-')}>
                <Art id={massage ? 'release-mobile' : 'precision-mobile'} alt={t('concept')} />
                <div>
                  <strong>
                    {t('body.selected')} · {active.map((z) => z.label[lang]).join(', ')}
                  </strong>
                  <p>{t(massage ? 'preference' : 'body.detail')}</p>
                </div>
              </div>
            ) : (
              t('body.empty')
            )}
          </div>
          <div className="links">
            <Consult id={type} label={massage ? 'cta.consult' : 'cta.price'} />
            {compact && <ServiceLink id="laser" />}
            {!!active.length && (
              <button
                className="textlink"
                onClick={() => {
                  dispatch({ id: type, clear: true })
                  setZoom('auto')
                }}
              >
                {t('body.clear')}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
