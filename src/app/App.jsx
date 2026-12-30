import { lazy, Suspense, useLayoutEffect, useReducer, useRef } from 'react'
import { Navigate, Link, Routes, Route, useLocation } from 'react-router-dom'
import { Site, useSite } from '../hooks/useSite'
import { translate, languages } from '../i18n'
import { draftReducer, empty, service } from '../data/model'
import { Go, Instagram, Contacts } from '../components/Common'
import Home from '../experiences/Home'
const Services = lazy(() => import('../routes/Services'))
const Booking = lazy(() => import('../routes/Booking'))
const Info = lazy(() => import('../routes/Info'))
const menu = {
  services: 'nav.services',
  experience: 'learn',
  studio: 'nav.about',
  prices: 'nav.prices',
  contact: 'nav.contact',
}
function Brand() {
  return (
    <Go className="brand">
      <svg aria-hidden="true" viewBox="0 0 48 52" width="44" height="48" fill="currentColor">
        <path d="M31 3A23 23 0 1 0 46 34C31 52 3 39 9 18Q13 5 31 3Z" />
        <path d="M32 9C33 18 34 20 41 21 34 22 33 24 32 33 31 24 30 22 23 21 30 20 31 18 32 9" />
      </svg>
      <span>
        LUNA<small>STUDIO RIGA</small>
      </span>
    </Go>
  )
}
function Languages() {
  const { lang, t } = useSite()
  const { pathname, search, hash } = useLocation()
  return (
    <div className="languages" role="group" aria-label={t('a11y.language')}>
      {languages.map((l) => (
        <Link
          aria-current={lang === l ? 'true' : undefined}
          lang={l}
          key={l}
          to={'/' + l + pathname.replace(/^\/(lv|en|ru)(?=\/|$)/, '') + search + hash}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  )
}
function Navigation({ label = 'a11y.menu' }) {
  const { t, page } = useSite()
  return (
    <nav aria-label={t(label)}>
      {Object.entries(menu).map(([id, k]) => (
        <Go
          key={id}
          className="navlink"
          to={'/' + id}
          aria-current={page === id ? 'page' : undefined}
        >
          {t(k)}
        </Go>
      ))}
    </nav>
  )
}
function Header() {
  const { t, page } = useSite()
  const dialog = useRef(),
    bar = useRef()
  useLayoutEffect(() => {
    if (page) return
    const node = bar.current
    const sync = () => node.toggleAttribute('data-scrolled', window.scrollY > 48)
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    return () => {
      window.removeEventListener('scroll', sync)
      node.removeAttribute('data-scrolled')
    }
  }, [page])
  return (
    <header ref={bar} className={page === '' ? 'over' : ''}>
      <a className="skip" href="#main">
        {t('a11y.skip')}
      </a>
      <div className="wrap top">
        <Brand />
        <Navigation />
        <div className="actions">
          <Instagram />
          <Languages />
          <Go to="/consultation" className="button">
            {t('ask')}
          </Go>
          <button
            className="burger"
            data-testid="menu"
            aria-haspopup="dialog"
            aria-label={t('a11y.menu')}
            onClick={() => dialog.current.showModal()}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label={t('a11y.menu')}
        onClick={(e) => {
          if (e.target.closest('a,button') || e.target === dialog.current) dialog.current.close()
        }}
      >
        <div>
          <button aria-label={t('cta.close')}>×</button>
          <Brand />
          <Navigation />
          <Languages />
          <Go to="/consultation" className="button">
            {t('cta.consult')}
          </Go>
        </div>
      </dialog>
    </header>
  )
}
function Footer() {
  const { t } = useSite()
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Brand />
            <Languages />
          </div>
          <Navigation label="footMenu" />
          <div>
            <Contacts />
            <Go className="navlink" to="/privacy">
              {t('nav.privacy')}
            </Go>
          </div>
        </div>
        <strong className="site-signature"><a className="creator-link" href="https://rvngzd.com/" target="_blank" rel="noopener noreferrer">CRAFTED BY RVNGZD ©</a></strong>
      </div>
    </footer>
  )
}
function Top({ path, hash }) {
  const first = useRef(true)
  useLayoutEffect(() => {
    const initial = first.current
    first.current = false
    if (hash) {
      // Lazy sections may mount after navigation. Once the target exists,
      // selection or dialog updates must never pull focus back up the page.
      const observer = new MutationObserver(jump)
      function jump() {
        const target = document.getElementById(hash.slice(1))
        if (!target) return
        observer.disconnect()
        target.scrollIntoView()
      }
      observer.observe(document.querySelector('main'), { childList: true, subtree: true })
      jump()
      const timer = setTimeout(() => observer.disconnect(), 5000)
      return () => {
        clearTimeout(timer)
        observer.disconnect()
      }
    }
    window.scrollTo(0, 0)
    if (!initial) document.getElementById('main').focus({ preventScroll: true })
  }, [path, hash])
  return null
}
export default function App() {
  const { pathname, hash } = useLocation()
  const [draft, dispatch] = useReducer(draftReducer, empty)
  const [prefix, ...parts] = pathname.slice(1).replace(/\/$/, '').split('/')
  const lang = languages.includes(prefix) ? prefix : 'lv'
  const path = prefix === lang ? parts.join('/') : 'missing'
  const [page, id] = path.split('/')
  const t = translate(lang)
  const valid = page === 'services' && parts.length === 2 && service(id)
  const title = valid
    ? t('service.' + id + '.name')
    : t({ ...menu, privacy: 'nav.privacy', consultation: 'booking.title' }[path] || '404.title')
  useLayoutEffect(() => {
    document.documentElement.lang = lang
    document.title = path ? title + ' | LUNA STUDIO RIGA' : t('seo.home.title')
    document.querySelector('meta[name=description]').content = valid
      ? t('service.' + id + '.description')
      : (path ? title + ' · ' : '') + t('seo.home.description')
  }, [lang, path])
  if (pathname === '/') return <Navigate to="/lv" replace />
  const error = (
    <div className="wrap pad">
      <p className="eyebrow">404</p>
      <h1>{t('404.title')}</h1>
      <Go>{t('nav.home')}</Go>
    </div>
  )
  return (
    <Site.Provider value={{ lang, t, page, draft, dispatch }}>
      <Header />
      <main id="main" tabIndex="-1">
        <Suspense
          fallback={
            <div className="wrap pad" role="status">
              LUNA
            </div>
          }
        >
          <Routes>
            <Route path={'/' + lang} element={<Home />} />
            {['services', 'services/:id', 'experience'].map((p) => (
              <Route
                key={p}
                path={'/' + lang + '/' + p}
                element={id && !valid ? error : <Services key={path} id={id} />}
              />
            ))}
            {['studio', 'prices', 'contact', 'privacy'].map((p) => (
              <Route key={p} path={'/' + lang + '/' + p} element={<Info />} />
            ))}
            <Route path={'/' + lang + '/consultation'} element={<Booking />} />
            <Route path="*" element={error} />
          </Routes>
          <Top path={path} hash={hash} />
        </Suspense>
      </main>
      <Footer />
    </Site.Provider>
  )
}
