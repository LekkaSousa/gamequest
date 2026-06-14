const RankingEntry = require('../../domain/entities/RankingEntry');

describe('RankingEntry Entity - TDD', () => {
  it('should create entry with default values', () => {
    const entry = new RankingEntry({ playerId: 'p1', username: 'hero' });
    expect(entry.totalXp).toBe(0);
    expect(entry.level).toBe(1);
    expect(entry.questsCompleted).toBe(0);
  });

  it('should add XP and recalculate level', () => {
    const entry = new RankingEntry({ playerId: 'p1', username: 'hero' });
    entry.addXp(400);
    expect(entry.totalXp).toBe(400);
    expect(entry.level).toBe(3);
    expect(entry.questsCompleted).toBe(1);
  });

  it('should throw for negative XP', () => {
    const entry = new RankingEntry({ playerId: 'p1', username: 'hero' });
    expect(() => entry.addXp(-10)).toThrow('XP cannot be negative');
  });
});
