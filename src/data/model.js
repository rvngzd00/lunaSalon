import services from './generated/services.json' with { type: 'json' }
import body from './generated/body-zones.json' with { type: 'json' }
export { services, body }
export const service = (id) => services.find((s) => s.id === id)
export const zonesFor = (id) => body.zones.filter((z) => z.category === service(id)?.category)
export const empty = { id: '', zones: [] }
export function draftReducer(state, { id = state.id, zone, clear }) {
  if (!service(id)) return empty
  const allowed = zonesFor(id).map((z) => z.id)
  let zones = clear ? [] : state.zones.filter((z) => allowed.includes(z))
  if (allowed.includes(zone)) {
    if (zones.includes(zone)) zones = zones.filter((z) => z !== zone)
    else {
      const exclusive = body.exclusiveGroups.find((g) => g.includes(zone))
      zones = [...zones.filter((z) => !exclusive?.includes(z)), zone]
    }
  }
  return { id, zones }
}
