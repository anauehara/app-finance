export class CreateInvestment {
  constructor(investmentRepository) {
    this.investmentRepository = investmentRepository
  }

  async execute({ name, type }) {
    if (!name || !type) {
      throw new Error('Name and type are required')
    }

    return this.investmentRepository.create({ name, type })
  }
}
