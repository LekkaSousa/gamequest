class GetPlayerQuestsUseCase {
  constructor(playerQuestRepository, questRepository) {
    this.playerQuestRepository = playerQuestRepository;
    this.questRepository = questRepository;
  }
  async execute(playerId) {
    const playerQuests = await this.playerQuestRepository.findByPlayerId(playerId);
    const result = [];
    for (const pq of playerQuests) {
      const quest = await this.questRepository.findById(pq.questId);
      result.push({ ...pq.toJSON(), quest: quest ? quest.toJSON() : null });
    }
    return result;
  }
}
module.exports = GetPlayerQuestsUseCase;
