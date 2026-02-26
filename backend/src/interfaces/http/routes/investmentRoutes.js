export function investmentRoutes(fastify, { createInvestment, getAllInvestments, logInvestmentValue, deleteInvestment }) {
  fastify.get('/investments', async (request, reply) => {
    const investments = await getAllInvestments.execute()
    return reply.send(investments)
  })

  fastify.post('/investments', async (request, reply) => {
    const { name, type } = request.body
    const investment = await createInvestment.execute({ name, type })
    return reply.status(201).send(investment)
  })

  fastify.post('/log', async (request, reply) => {
    const { name, type, value } = request.body
    const result = await logInvestmentValue.execute({ name, type, value })
    return reply.status(201).send(result)
  })

  fastify.delete('/investments/:id', async (request, reply) => {
    const { id } = request.params
    try {
      await deleteInvestment.execute({ id })
      return reply.status(204).send()
    } catch (error) {
      fastify.log.error(error)
      return reply.status(404).send({ error: error.message })
    }
  })
}
