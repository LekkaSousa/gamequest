const PlayerQuest = require('../entities/PlayerQuest');

class StartQuestUseCase {
  constructor(questRepository, playerQuestRepository) {
    this.questRepository = questRepository;
    this.playerQuestRepository = playerQuestRepository;
  }
  async execute({ playerId, questId }) {
    const quest = await this.questRepository.findById(questId);
    if (!quest) throw new Error('Quest not found');
    if (!quest.isActive) throw new Error('Quest is not available');

    const existing = await this.playerQuestRepository.findByPlayerAndQuest(playerId, questId);
    if (existing && existing.status === 'IN_PROGRESS') throw new Error('Quest already in progress');

    const playerQuest = new PlayerQuest({ playerId, questId });
    await this.playerQuestRepository.save(playerQuest);
    return { playerQuest: playerQuest.toJSON(), quest: quest.toJSON() };
  }
}
module.exports = StartQuestUseCase;
