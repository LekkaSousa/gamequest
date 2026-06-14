class CompleteQuestUseCase {
  constructor(questRepository, playerQuestRepository) {
    this.questRepository = questRepository;
    this.playerQuestRepository = playerQuestRepository;
  }
  async execute({ playerId, questId }) {
    const existing = await this.playerQuestRepository.findByPlayerAndQuest(playerId, questId);
    if (!existing) throw new Error('Quest not started');
    if (existing.status !== 'IN_PROGRESS') throw new Error('Quest is not in progress');

    const quest = await this.questRepository.findById(questId);
    existing.complete(quest.xpReward);
    await this.playerQuestRepository.save(existing);

    return { playerQuest: existing.toJSON(), xpEarned: quest.xpReward };
  }
}
module.exports = CompleteQuestUseCase;
