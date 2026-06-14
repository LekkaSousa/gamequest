const IPlayerQuestRepository = require('../../domain/repositories/IPlayerQuestRepository');

class InMemoryPlayerQuestRepository extends IPlayerQuestRepository {
  constructor() {
    super();
    this.records = new Map();
  }
  async findByPlayerId(playerId) {
    return Array.from(this.records.values()).filter(r => r.playerId === playerId);
  }
  async findByPlayerAndQuest(playerId, questId) {
    return Array.from(this.records.values()).find(r => r.playerId === playerId && r.questId === questId) || null;
  }
  async save(playerQuest) { this.records.set(playerQuest.id, playerQuest); return playerQuest; }
  async findCompleted(playerId) {
    return Array.from(this.records.values()).filter(r => r.playerId === playerId && r.status === 'COMPLETED');
  }
}
module.exports = InMemoryPlayerQuestRepository;
