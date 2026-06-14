const Quest = require('../../domain/entities/Quest');

describe('Quest Entity - TDD', () => {
  it('should calculate xp reward by type strategy', () => {
    expect(Quest.calculateXpReward('KILL', 2)).toBe(150);    // 2*50*1.5
    expect(Quest.calculateXpReward('EXPLORE', 2)).toBe(100); // 2*50*1.0
    expect(Quest.calculateXpReward('CRAFT', 2)).toBe(120);   // 2*50*1.2
    expect(Quest.calculateXpReward('STORY', 2)).toBe(200);   // 2*50*2.0
  });

  it('should throw for invalid type', () => {
    expect(() => Quest.validate({ title: 'Test', type: 'INVALID', difficulty: 1 }))
      .toThrow('Invalid quest type');
  });

  it('should throw for difficulty out of range', () => {
    expect(() => Quest.validate({ title: 'Test', type: 'KILL', difficulty: 11 }))
      .toThrow('Difficulty must be between 1 and 10');
  });

  it('should throw for short title', () => {
    expect(() => Quest.validate({ title: 'ab', type: 'KILL', difficulty: 1 }))
      .toThrow('Quest title must be at least 3 characters');
  });
});
