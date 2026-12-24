import { useState } from 'react'
import { useSite } from '../hooks/useSite'
import { Art, Consult } from '../components/Common'

export default function Comparison({
  left = 'shaved',
  right = 'waxed',
  labels = ['compare.left', 'compare.right'],
  note = 'compare.note',
}) {
  const { t } = useSite(),
    [pos, setPos] = useState(50)
  function move(e) {
    const el = e.currentTarget
    if (!el.hasPointerCapture(e.pointerId)) return
    const r = el.getBoundingClientRect()
    setPos(Math.round(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100))))
  }
  return (
    <section id="comparison" className="compare">
      <div className="wrap pad split">
        <div>
          <p className="eyebrow">{t('group.waxing')}</p>
          <h2>{t('compare.title')}</h2>
          <p>
            {t('shaving')} {t('service.waxing.description')}
          </p>
          <p>{t(note)}</p>
          <Consult id="waxing" />
        </div>
        <div>
          <div className="comparelabels">
            {labels.map((k) => (
              <span key={k}>{t(k)}</span>
            ))}
          </div>
          <div
            data-testid="comparison"
            className="comparestage"
            onPointerDown={(e) => {
              if (e.isPrimary && e.button === 0) {
                e.currentTarget.setPointerCapture(e.pointerId)
                move(e)
              }
            }}
            onPointerMove={move}
          >
            <Art id={right} alt={t(labels[1])} />
            <Art
              id={left}
              alt={t(labels[0])}
              style={{ clipPath: 'inset(0 ' + (100 - pos) + '% 0 0)' }}
            />
            <div className="divider" style={{ left: pos + '%' }}>
              <span>↔</span>
            </div>
          </div>
          <input
            aria-label={t('a11y.divider')}
            type="range"
            min="0"
            max="100"
            value={pos}
            onChange={(e) => setPos(+e.target.value)}
          />
          <p>{t('compare.help')}</p>
        </div>
      </div>
    </section>
  )
}
