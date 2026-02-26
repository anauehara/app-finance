import { prisma } from '../database/prismaClient.js'

export class PrismaInvestmentRepository {
  async create({ name, type }) {
    return prisma.investment.create({
      data: { name, type },
    })
  }

  async findAll() {
    return prisma.investment.findMany({
      orderBy: { createdAt: 'desc' },
    })
  }

  async findById(id) {
    return prisma.investment.findUnique({
      where: { id },
    })
  }

  async findByNameAndType(name, type) {
    return prisma.investment.findFirst({
      where: { name, type },
    })
  }

  async delete(id) {
    return prisma.investment.delete({
      where: { id },
    })
  }
}
