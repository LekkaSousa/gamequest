class RankingController {
  constructor(getRankingUseCase, updateScoreUseCase) {
    this.getRankingUseCase = getRankingUseCase;
    this.updateScoreUseCase = updateScoreUseCase;
  }
  async getRanking(req, res) {
    try {
      const limit = parseInt(req.query.limit) || 10;
      const ranking = await this.getRankingUseCase.execute(limit);
      return res.json(ranking);
    } catch (e) { return res.status(500).json({ error: e.message }); }
  }
  async updateScore(req, res) {
    try {
      const { playerId, username, xpEarned } = req.body;
      if (!playerId || xpEarned === undefined) return res.status(400).json({ error: 'playerId and xpEarned required' });
      const entry = await this.updateScoreUseCase.execute({ playerId, username, xpEarned });
      return res.json(entry);
    } catch (e) { return res.status(400).json({ error: e.message }); }
  }
}
module.exports = RankingController;
