import 'dotenv/config'

// Infrastructure
import { PrismaInvestmentRepository } from './infrastructure/repositories/PrismaInvestmentRepository.js'
import { PrismaEntryRepository } from './infrastructure/repositories/PrismaEntryRepository.js'

// Use cases
import { CreateInvestment } from './application/usecases/CreateInvestment.js'
import { GetAllInvestments } from './application/usecases/GetAllInvestments.js'
import { AddEntry } from './application/usecases/AddEntry.js'
import { GetInvestmentHistory } from './application/usecases/GetInvestmentHistory.js'
import { LogInvestmentValue } from './application/usecases/LogInvestmentValue.js'
import { DeleteInvestment } from './application/usecases/DeleteInvestment.js'

// Server
import { createServer } from './interfaces/http/server.js'

// Repositories
const investmentRepository = new PrismaInvestmentRepository()
const entryRepository = new PrismaEntryRepository()

// Use cases with injected repositories
const usecases = {
  createInvestment: new CreateInvestment(investmentRepository),
  getAllInvestments: new GetAllInvestments(investmentRepository),
  addEntry: new AddEntry(entryRepository, investmentRepository),
  getInvestmentHistory: new GetInvestmentHistory(investmentRepository, entryRepository),
  logInvestmentValue: new LogInvestmentValue(investmentRepository, entryRepository),
  deleteInvestment: new DeleteInvestment(investmentRepository),
}

// Start server
const fastify = createServer(usecases)

fastify.listen({ port: 3000, host: '0.0.0.0' }, (err) => {
  if (err) {
    fastify.log.error(err)
    process.exit(1)
  }
})
