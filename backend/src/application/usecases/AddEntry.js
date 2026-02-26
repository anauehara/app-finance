export class AddEntry {
  constructor(entryRepository, investmentRepository) {
    this.entryRepository = entryRepository
    this.investmentRepository = investmentRepository
  }

  async execute({ investmentId, value, date }) {
    if (!investmentId || value === undefined || !date) {
      throw new Error('investmentId, value and date are required')
    }

    const investment = await this.investmentRepository.findById(investmentId)
    if (!investment) {
      throw new Error('Investment not found')
    }

    return this.entryRepository.create({ investmentId, value, date: new Date(date) })
  }
}
