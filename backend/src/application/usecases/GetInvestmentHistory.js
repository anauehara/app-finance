export class GetInvestmentHistory {
  constructor(investmentRepository, entryRepository) {
    this.investmentRepository = investmentRepository
    this.entryRepository = entryRepository
  }

  async execute({ investmentId }) {
    const investment = await this.investmentRepository.findById(investmentId)
    if (!investment) {
      throw new Error('Investment not found')
    }

    const entries = await this.entryRepository.findByInvestmentId(investmentId)

    return { investment, entries }
  }
}
