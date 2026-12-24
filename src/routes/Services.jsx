import { Component, lazy, Suspense } from 'react'
import { useSite } from '../hooks/useSite'
import { services, service } from '../data/model'
import { Go, Art, Consult, FAQ, ServiceLink } from '../components/Common'
import { BodyMap } from '../experiences/BodyMap'
import { FaceExplorer, FacialCare } from '../experiences/Face'
import Comparison from '../experiences/Comparison'
import Journey from '../experiences/Journey'
import hot from '../data/generated/face-hotspots.json'
const Lab = lazy(() => import('../experiences/Lab'))
class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
function Guide() {
  const { t } = useSite()
  const fallback = (
    <section className="wrap pad split">
      <Art id="anatomy" alt={t('lab.note')} />
      <div>
        <h2>{t('lab.title')}</h2>
        {['epidermis', 'dermis', 'subcutis', 'follicle', 'sebaceous'].map((x) => (
          <p key={x}>{t('lab.' + x)}</p>
        ))}
        {[1, 2, 3, 4].map((i) => (
          <p key={i}>{t('laser.story.' + i)}</p>
        ))}
        <Consult id="laser" />
      </div>
    </section>
  )
  return (
    <Boundary fallback={fallback}>
      <Suspense fallback={<p role="status">{t('lab.title')}</p>}>
        <Lab />
      </Suspense>
    </Boundary>
  )
}
const media = {
  laser: 'precision-mobile',
  facial: 'ritual-mobile',
  waxing: 'wax-mobile',
  massage: 'release-mobile',
}
export default function Services({ id }) {
  const { page, t } = useSite()
  if (page === 'experience')
    return (
      <>
        <section className="wrap pad">
          <p className="eyebrow">Luna Studio Riga</p>
          <h1>{t('guide')}</h1>
          <div className="links">
            {Object.entries({
              lab: 'lab.title',
              story: 'laser.story.title',
              comparison: 'compare.title',
              journey: 'journey.title',
            }).map(([anchor, key]) => (
              <Go key={anchor} to={'/experience#' + anchor}>
                {t(key)}
              </Go>
            ))}
          </div>
        </section>
        <Guide />
        <Comparison />
        <Journey />
      </>
    )
  if (!id) return <ServiceList />
  const cat = service(id).category
  const detail = hot.find((h) => h.serviceExample === id)
  const image = detail?.id || media[cat]
  const link = detail
    ? '/services/meder#face'
    : '/services/' +
      id +
      '#' +
      { laser: 'areas', facial: 'face', waxing: 'comparison', massage: 'areas' }[cat]
  return (
    <>
      <section className={'servicehero ' + cat}>
        <div className="wrap feature pad">
          <div className="intro">
            <p className="eyebrow">LUNA · {t('nav.services')}</p>
            <h1>{t('service.' + id + '.name')}</h1>
            <p className="lead">{t('service.' + id + '.description')}</p>
          </div>
          <figure className="visual">
            <Art loading="eager" id={image} alt={t('concept')} />
            <figcaption>{t('campaign.notice')}</figcaption>
          </figure>
          <div className="controls">
            <div className="links">
              <Consult id={id} label="cta.price" />
              <Go to={link}>
                {t(
                  {
                    laser: 'body.title',
                    facial: 'face.title',
                    waxing: 'compare.title',
                    massage: 'massage.title',
                  }[cat],
                )}
              </Go>
            </div>
          </div>
        </div>
      </section>
      {cat === 'laser' && (
        <>
          <BodyMap />
          <Guide />
          <Journey id={id} />
        </>
      )}
      {id === 'meder' && (
        <>
          <FaceExplorer />
          <FacialCare />
        </>
      )}
      {detail && (
        <section className="paper">
          <div className="wrap pad split">
            <div>
              <p className="eyebrow">MEDER</p>
              <h2>{t('topics')}</h2>
              <p>{t('facial.note')}</p>
              <Go to="/services/meder#care">{t('facial.title')}</Go>
            </div>
            <figure>
              <Art id="drop" alt={t('serum')} />
              <figcaption>{t('serum')}</figcaption>
            </figure>
          </div>
        </section>
      )}
      {cat === 'waxing' && <Comparison />}
      {cat === 'massage' && <BodyMap initial={id} />}
      <FAQ laser={cat === 'laser'} />
    </>
  )
}
function ServiceList() {
  const { t } = useSite()
  return (
    <section className="wrap serviceindex pad">
      <p className="eyebrow">Luna Studio Riga</p>
      <h1>{t('nav.services')}</h1>
      <p>{t('campaign.notice')}</p>
      {Object.entries(media).map(([cat, image]) => (
        <article className="split" key={cat}>
          <figure>
            <Art id={image} alt={t('concept')} />
          </figure>
          <div>
            <h2>{t('group.' + cat)}</h2>
            {services
              .filter((s) => s.category === cat)
              .map((s) => (
                <ServiceLink key={s.id} id={s.id}>
                  {['laser', 'waxing'].includes(cat) ? t('explore') : undefined}
                </ServiceLink>
              ))}
          </div>
        </article>
      ))}
    </section>
  )
}
