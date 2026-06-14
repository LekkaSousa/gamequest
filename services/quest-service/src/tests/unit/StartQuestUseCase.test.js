const StartQuestUseCase = require('../../domain/use-cases/StartQuestUseCase');
const InMemoryQuestRepository = require('../../infrastructure/database/InMemoryQuestRepository');
const InMemoryPlayerQuestRepository = require('../../infrastructure/database/InMemoryPlayerQuestRepository');

describe('StartQuestUseCase - TDD', () => {
  let useCase, questRepo, playerQuestRepo;

  beforeEach(() => {
    questRepo = new InMemoryQuestRepository();
    playerQuestRepo = new InMemoryPlayerQuestRepository();
    useCase = new StartQuestUseCase(questRepo, playerQuestRepo);
  });

  it('should start a valid quest', async () => {
    const quests = await questRepo.findAll();
    const quest = quests[0];
    const result = await useCase.execute({ playerId: 'player-1', questId: quest.id });
    expect(result.playerQuest.status).toBe('IN_PROGRESS');
    expect(result.playerQuest.playerId).toBe('player-1');
  });

  it('should throw if quest does not exist', async () => {
    await expect(useCase.execute({ playerId: 'player-1', questId: 'invalid-id' }))
      .rejects.toThrow('Quest not found');
  });

  it('should throw if quest already in progress', async () => {
    const quests = await questRepo.findAll();
    const quest = quests[0];
    await useCase.execute({ playerId: 'player-1', questId: quest.id });
    await expect(useCase.execute({ playerId: 'player-1', questId: quest.id }))
      .rejects.toThrow('Quest already in progress');
  });
});
