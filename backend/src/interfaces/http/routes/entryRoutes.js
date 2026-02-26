export function entryRoutes(fastify, { addEntry, getInvestmentHistory }) {
  fastify.get('/investments/:investmentId/entries', async (request, reply) => {
    const { investmentId } = request.params
    const history = await getInvestmentHistory.execute({ investmentId })
    return reply.send(history)
  })

  fastify.post('/investments/:investmentId/entries', async (request, reply) => {
    const { investmentId } = request.params
    const { value, date } = request.body
    const entry = await addEntry.execute({ investmentId, value, date })
    return reply.status(201).send(entry)
  })
}
