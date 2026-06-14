const GetRankingUseCase = require('../../domain/use-cases/GetRankingUseCase');
const UpdateScoreUseCase = require('../../domain/use-cases/UpdateScoreUseCase');
const InMemoryRankingRepository = require('../../infrastructure/database/InMemoryRankingRepository');

describe('GetRankingUseCase - TDD', () => {
  let repo, getRanking, updateScore;
  beforeEach(() => {
    repo = new InMemoryRankingRepository();
    getRanking = new GetRankingUseCase(repo);
    updateScore = new UpdateScoreUseCase(repo);
  });

  it('should return empty ranking', async () => {
    const result = await getRanking.execute(10);
    expect(result).toEqual([]);
  });

  it('should return ranking sorted by XP desc with rank position', async () => {
    await updateScore.execute({ playerId: 'p1', username: 'warrior', xpEarned: 100 });
    await updateScore.execute({ playerId: 'p2', username: 'mage', xpEarned: 500 });
    await updateScore.execute({ playerId: 'p3', username: 'rogue', xpEarned: 250 });
    const result = await getRanking.execute(10);
    expect(result[0].rank).toBe(1);
    expect(result[0].username).toBe('mage');
    expect(result[1].username).toBe('rogue');
    expect(result[2].username).toBe('warrior');
  });

  it('should respect limit parameter', async () => {
    await updateScore.execute({ playerId: 'p1', username: 'a', xpEarned: 100 });
    await updateScore.execute({ playerId: 'p2', username: 'b', xpEarned: 200 });
    await updateScore.execute({ playerId: 'p3', username: 'c', xpEarned: 300 });
    const result = await getRanking.execute(2);
    expect(result.length).toBe(2);
  });
});
