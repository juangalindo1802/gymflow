export function pickFields(payload, fields) {
  return Object.fromEntries(
    Object.entries(payload).filter(
      ([key, value]) => fields.includes(key) && value !== undefined,
    ),
  )
}
