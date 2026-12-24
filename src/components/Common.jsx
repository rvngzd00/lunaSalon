import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useSite } from '../hooks/useSite'
import assets from '../data/generated/assets.json'
import contacts from '../data/generated/contacts.json'
export { assets }
export function Art({ id, alt = '', ...props }) {
  const [failed, set] = useState(null)
  const item = assets[id],
    fallback = assets[item.fallback]
  return (
    <img
      loading="lazy"
      decoding="async"
      width={item.width}
      height={item.height}
      alt={alt}
      src={((failed === id && fallback) || item).url}
      onError={() => set(id)}
      className={failed === id ? 'fallback' : ''}
      {...props}
    />
  )
}
export function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="30"
      height="16"
      viewBox="0 0 30 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
    >
      <path d="M1 8H28M21 1l7 7-7 7" />
    </svg>
  )
}
export function Instagram({ label = false }) {
  const { t } = useSite()
  return (
    <a
      className="instagram"
      aria-label={t('cta.instagram')}
      href={contacts.instagram}
      target="_blank"
      rel="noreferrer"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        width="21"
        height="21"
      >
        <rect x="2.4" y="2.4" width="19.2" height="19.2" rx="5.6" />
        <circle cx="12" cy="12" r="4.65" />
        <circle cx="17.8" cy="6.3" r="1.25" fill="currentColor" stroke="none" />
      </svg>
      {label && 'Instagram'}
    </a>
  )
}
export function Go({ to = '', children, className = 'textlink', choose, ...props }) {
  const { lang, dispatch } = useSite()
  return (
    <Link
      to={'/' + lang + to}
      className={className}
      onClick={choose ? () => dispatch({ id: choose }) : undefined}
      {...props}
    >
      {children}
    </Link>
  )
}
export function Consult({ id, label }) {
  const { t } = useSite()
  return (
    <Go className="button" to="/consultation" choose={id}>
      {t(label || 'cta.consult')}
    </Go>
  )
}
export function ServiceLink({ id, children }) {
  const { t } = useSite()
  return <Go to={'/services/' + id}>{children || t('service.' + id + '.name')}</Go>
}
export function Contacts() {
  const { t } = useSite()
  return (
    <div className="contacts">
      <a href={'tel:' + contacts.phone}>+371 29 263 634</a>
      <Instagram label />
      <a href={contacts.map} target="_blank" rel="noreferrer">
        {t('map')}
      </a>
    </div>
  )
}
export function StudioBand() {
  const { t } = useSite()
  return (
    <section className="dark band">
      <Art id="still" />
      <div className="wrap pad split">
        <div>
          <p className="eyebrow">Luna Studio Riga</p>
          <h2>{t('footer.address')}</h2>
          <p>{t('about.hours')}</p>
        </div>
        <div>
          <Contacts />
          <Consult />
        </div>
      </div>
    </section>
  )
}
export function FAQ({ laser = false }) {
  const { t } = useSite()
  return (
    <section className="wrap pad split faq">
      <h2>{t('faq.title')}</h2>
      <div>
        {(laser ? ['price', 'sessions', 'booking'] : ['price', 'booking']).map((k) => (
          <details key={k}>
            <summary>{t('faq.' + k + '.q')}</summary>
            <p>{t('faq.' + k + '.a')}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
