class IPlayerQuestRepository {
  async findByPlayerId(playerId) { throw new Error('Not implemented'); }
  async findByPlayerAndQuest(playerId, questId) { throw new Error('Not implemented'); }
  async save(playerQuest) { throw new Error('Not implemented'); }
  async findCompleted(playerId) { throw new Error('Not implemented'); }
}
module.exports = IPlayerQuestRepository;
