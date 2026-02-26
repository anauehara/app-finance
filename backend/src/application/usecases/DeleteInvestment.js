export class DeleteInvestment {
  constructor(investmentRepository) {
    this.investmentRepository = investmentRepository
  }

  async execute({ id }) {
    const investment = await this.investmentRepository.findById(id)
    if (!investment) {
      throw new Error('Investment not found')
    }

    return this.investmentRepository.delete(id)
  }
}
