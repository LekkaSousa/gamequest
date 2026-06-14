const RankingEntry = require('../entities/RankingEntry');

class UpdateScoreUseCase {
  constructor(rankingRepository) { this.rankingRepository = rankingRepository; }
  async execute({ playerId, username, xpEarned, level }) {
    let entry = await this.rankingRepository.findByPlayerId(playerId);
    if (!entry) {
      entry = new RankingEntry({ playerId, username, totalXp: 0, questsCompleted: 0, level: 1 });
    }
    entry.addXp(xpEarned);
    if (username) entry.username = username;
    await this.rankingRepository.save(entry);
    return entry.toJSON();
  }
}
module.exports = UpdateScoreUseCase;
