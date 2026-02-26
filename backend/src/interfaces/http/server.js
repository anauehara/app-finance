import Fastify from 'fastify'
import { investmentRoutes } from './routes/investmentRoutes.js'
import { entryRoutes } from './routes/entryRoutes.js'

export function createServer(usecases) {
  const fastify = Fastify({ logger: true })

  fastify.register(async (instance) => {
    investmentRoutes(instance, usecases)
    entryRoutes(instance, usecases)
  }, { prefix: '/api' })

  return fastify
}
