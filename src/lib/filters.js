/** Case-insensitive match of a query against any of the given string fields. */
export function matchesQuery(query, ...fields) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return fields.some((field) => field && String(field).toLowerCase().includes(q))
}

export const matchesSubmission = (item, query) =>
  matchesQuery(query, item.id, item.title, item.user.name, item.category)

export function hoursSince(date) {
  return (Date.now() - new Date(date).getTime()) / 3_600_000
}
