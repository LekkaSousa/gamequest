class ListQuestsUseCase {
  constructor(questRepository) { this.questRepository = questRepository; }
  async execute() {
    const quests = await this.questRepository.findActive();
    return quests.map(q => q.toJSON());
  }
}
module.exports = ListQuestsUseCase;
