export class LogInvestmentValue {
  constructor(investmentRepository, entryRepository) {
    this.investmentRepository = investmentRepository
    this.entryRepository = entryRepository
  }

  async execute({ name, type, value }) {
    if (!name || !type || value === undefined) {
      throw new Error('name, type and value are required')
    }

    let investment = await this.investmentRepository.findByNameAndType(name, type)

    if (!investment) {
      investment = await this.investmentRepository.create({ name, type })
    }

    const entry = await this.entryRepository.create({
      investmentId: investment.id,
      value: Number(value),
      date: new Date(),
    })

    return { investment, entry }
  }
}
