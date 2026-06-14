class GetRankingUseCase {
  constructor(rankingRepository) { this.rankingRepository = rankingRepository; }
  async execute(limit = 10) {
    const entries = await this.rankingRepository.findTopN(limit);
    return entries.map((entry, index) => ({ rank: index + 1, ...entry.toJSON() }));
  }
}
module.exports = GetRankingUseCase;
