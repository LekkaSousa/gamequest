class QuestController {
  constructor(listQuestsUseCase, startQuestUseCase, completeQuestUseCase, getPlayerQuestsUseCase) {
    this.listQuestsUseCase = listQuestsUseCase;
    this.startQuestUseCase = startQuestUseCase;
    this.completeQuestUseCase = completeQuestUseCase;
    this.getPlayerQuestsUseCase = getPlayerQuestsUseCase;
  }

  async list(req, res) {
    try {
      const quests = await this.listQuestsUseCase.execute();
      return res.json(quests);
    } catch (e) { return res.status(500).json({ error: e.message }); }
  }

  async start(req, res) {
    try {
      const { questId } = req.body;
      if (!questId) return res.status(400).json({ error: 'questId is required' });
      const result = await this.startQuestUseCase.execute({ playerId: req.player.id, questId });
      return res.status(201).json(result);
    } catch (e) { return res.status(400).json({ error: e.message }); }
  }

  async complete(req, res) {
    try {
      const { questId } = req.body;
      if (!questId) return res.status(400).json({ error: 'questId is required' });
      const result = await this.completeQuestUseCase.execute({ playerId: req.player.id, questId });
      return res.status(200).json(result);
    } catch (e) { return res.status(400).json({ error: e.message }); }
  }

  async getMyQuests(req, res) {
    try {
      const quests = await this.getPlayerQuestsUseCase.execute(req.player.id);
      return res.json(quests);
    } catch (e) { return res.status(500).json({ error: e.message }); }
  }
}
module.exports = QuestController;
