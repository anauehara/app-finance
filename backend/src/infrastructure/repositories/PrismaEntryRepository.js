import { prisma } from '../database/prismaClient.js'

export class PrismaEntryRepository {
  async create({ investmentId, value, date }) {
    return prisma.entry.create({
      data: { investmentId, value, date },
    })
  }

  async findByInvestmentId(investmentId) {
    return prisma.entry.findMany({
      where: { investmentId },
      orderBy: { date: 'asc' },
    })
  }

  async delete(id) {
    return prisma.entry.delete({
      where: { id },
    })
  }
}
