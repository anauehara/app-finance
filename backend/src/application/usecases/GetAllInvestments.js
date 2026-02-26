export class GetAllInvestments {
  constructor(investmentRepository) {
    this.investmentRepository = investmentRepository
  }

  async execute() {
    return this.investmentRepository.findAll()
  }
}
