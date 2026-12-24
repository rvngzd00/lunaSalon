import { useSite } from '../hooks/useSite'
import { Go, Contacts, Consult, Art, FAQ } from '../components/Common'
import { services } from '../data/model'
export default function Info() {
  const { page, t } = useSite()
  if (page === 'prices')
    return (
      <>
        <section className="wrap pad">
          <p className="eyebrow">LUNA STUDIO RIGA</p>
          <h1>{t('pricing.title')}</h1>
          <p className="lead">{t('pricing.body')}</p>
          {services.map((s) => (
            <Go to="/consultation" choose={s.id} className="pricerow" key={s.id}>
              <span>{t('service.' + s.id + '.name')}</span>
              <span>{t('cta.price')}</span>
            </Go>
          ))}
        </section>
        <FAQ />
      </>
    )
  if (page === 'privacy')
    return (
      <section className="wrap pad">
        <p className="eyebrow">Luna Studio Riga</p>
        <h1>{t('privacy.title')}</h1>
        <p className="lead">{t('privacy.body')}</p>
        <Go>{t('nav.home')}</Go>
      </section>
    )
  const studio = page === 'studio'
  return (
    <>
      <section className="wrap pad split location">
        <div>
          <p className="eyebrow">Luna Studio Riga</p>
          <h1>{t(studio ? 'about.title' : 'nav.contact')}</h1>
          <p className="lead">{t('footer.address')}</p>
          <p>{t(studio ? 'about.body' : 'pricing.body')}</p>
          <p>{t('about.hours')}</p>
          {studio ? <Go to="/services">{t('menu')}</Go> : <Contacts />}
          <div className="links">
            <Consult />
            {!studio && <Go to="/prices">{t('nav.prices')}</Go>}
          </div>
          {!studio && <p className="notice">{t('booking.demo')}</p>}
        </div>
        <figure>
          <Art loading="eager" id={studio ? 'linen' : 'still'} alt={t('concept')} />
          <figcaption>{t('campaign.notice')}</figcaption>
        </figure>
      </section>
      {studio && <FAQ />}
    </>
  )
}
