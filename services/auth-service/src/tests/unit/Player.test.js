const Player = require('../../domain/entities/Player');

describe('Player Entity - TDD', () => {
  describe('create()', () => {
    it('should create player with valid data', async () => {
      const player = await Player.create({
        username: 'hero123',
        email: 'hero@quest.com',
        password: 'secret123'
      });
      expect(player.username).toBe('hero123');
      expect(player.email).toBe('hero@quest.com');
      expect(player.level).toBe(1);
      expect(player.xp).toBe(0);
      expect(player.passwordHash).toBeDefined();
    });

    it('should throw error for short username', async () => {
      await expect(Player.create({ username: 'ab', email: 'a@b.com', password: '123456' }))
        .rejects.toThrow('Username must be between 3 and 20 characters');
    });

    it('should throw error for invalid email', async () => {
      await expect(Player.create({ username: 'hero', email: 'notanemail', password: '123456' }))
        .rejects.toThrow('Invalid email address');
    });

    it('should throw error for short password', async () => {
      await expect(Player.create({ username: 'hero', email: 'h@q.com', password: '123' }))
        .rejects.toThrow('Password must be at least 6 characters');
    });
  });

  describe('verifyPassword()', () => {
    it('should return true for correct password', async () => {
      const player = await Player.create({ username: 'hero', email: 'h@q.com', password: 'correct' });
      expect(await player.verifyPassword('correct')).toBe(true);
    });

    it('should return false for wrong password', async () => {
      const player = await Player.create({ username: 'hero', email: 'h@q.com', password: 'correct' });
      expect(await player.verifyPassword('wrong')).toBe(false);
    });
  });

  describe('gainXp()', () => {
    it('should increase XP and recalculate level', async () => {
      const player = await Player.create({ username: 'hero', email: 'h@q.com', password: '123456' });
      player.gainXp(400);
      expect(player.xp).toBe(400);
      expect(player.level).toBe(3); // floor(sqrt(400/100))+1 = floor(2)+1 = 3
    });

    it('should throw for non-positive XP', async () => {
      const player = await Player.create({ username: 'hero', email: 'h@q.com', password: '123456' });
      expect(() => player.gainXp(-10)).toThrow('XP amount must be positive');
    });
  });

  describe('calculateLevel()', () => {
    it('should calculate level 1 for 0 xp', () => {
      expect(Player.calculateLevel(0)).toBe(1);
    });
    it('should calculate level 2 for 100 xp', () => {
      expect(Player.calculateLevel(100)).toBe(2);
    });
    it('should calculate level 3 for 400 xp', () => {
      expect(Player.calculateLevel(400)).toBe(3);
    });
  });
});
