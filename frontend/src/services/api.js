const BASE_URL = '/api'

export async function getInvestments() {
  const res = await fetch(`${BASE_URL}/investments`)
  if (!res.ok) throw new Error('Failed to fetch investments')
  return res.json()
}

export async function createInvestment({ name, type }) {
  const res = await fetch(`${BASE_URL}/investments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, type }),
  })
  if (!res.ok) throw new Error('Failed to create investment')
  return res.json()
}

export async function getInvestmentHistory(investmentId) {
  const res = await fetch(`${BASE_URL}/investments/${investmentId}/entries`)
  if (!res.ok) throw new Error('Failed to fetch history')
  return res.json()
}

export async function addEntry({ investmentId, value, date }) {
  const res = await fetch(`${BASE_URL}/investments/${investmentId}/entries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ value: Number(value), date }),
  })
  if (!res.ok) throw new Error('Failed to add entry')
  return res.json()
}

export async function logInvestmentValue({ name, type, value }) {
  const res = await fetch(`${BASE_URL}/log`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, type, value: Number(value) }),
  })
  if (!res.ok) throw new Error('Failed to log value')
  return res.json()
}

export async function deleteInvestment(id) {
  const res = await fetch(`${BASE_URL}/investments/${id}`, {
    method: 'DELETE',
  })
  if (!res.ok) throw new Error('Failed to delete investment')
}
