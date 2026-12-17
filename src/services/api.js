export async function submitProblemToApi(payload) {
  const baseUrl = import.meta.env.VITE_API_BASE_URL || ''
  return { ok: true, data: payload, baseUrl }
}
