import { useState, useRef } from 'react'
import { useSite } from '../hooks/useSite'
import { services, service, zonesFor } from '../data/model'
import { Contacts } from '../components/Common'
export default function Booking() {
  const { lang, t, draft, dispatch } = useSite(),
    [status, set] = useState({}),
    field = useRef()
  const current = service(draft.id),
    areas = zonesFor(draft.id)
  const message = current
    ? [
        t('booking.message'),
        [current.name[lang], ...draft.zones.map((z) => t('zone.' + z))].join(' · ') + '.',
        t('priceRequest'),
      ].join('\n')
    : ''
  async function copy() {
    try {
      await navigator.clipboard.writeText(message)
      set({ message, key: 'booking.copied' })
    } catch {
      field.current.focus()
      field.current.select()
      set({ message, key: 'booking.copyError' })
    }
  }
  return (
    <section className="wrap pad split booking">
      <div>
        <p className="eyebrow">LUNA STUDIO RIGA</p>
        <h1>{t('booking.title')}</h1>
        <p>{t('booking.demo')}</p>
        <Contacts />
      </div>
      <div onChange={() => set({})}>
        <label>
          {t('booking.service')}
          <select required value={draft.id} onChange={(e) => dispatch({ id: e.target.value })}>
            <option value="">{t('booking.choose')}</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name[lang]}
              </option>
            ))}
          </select>
        </label>
        {!!areas.length && (
          <fieldset>
            <legend>{t('booking.zones')}</legend>
            {areas.map((z) => (
              <label key={z.id}>
                <input
                  type="checkbox"
                  checked={draft.zones.includes(z.id)}
                  onChange={() => dispatch({ zone: z.id })}
                />
                {z.label[lang]}
              </label>
            ))}
          </fieldset>
        )}
        <label>
          {t('booking.summary')}
          <textarea
            id="draft"
            ref={field}
            readOnly
            placeholder={t('booking.required')}
            value={message}
          />
        </label>
        <button className="button" disabled={!draft.id} onClick={copy}>
          {t('cta.copy')}
        </button>
        <p aria-live="polite">{status.message === message ? t(status.key) : ''}</p>
      </div>
    </section>
  )
}
