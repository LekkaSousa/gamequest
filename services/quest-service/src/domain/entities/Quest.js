const { v4: uuidv4 } = require('uuid');

// Strategy Pattern: different reward strategies per quest type
const REWARD_STRATEGIES = {
  KILL: (base) => base * 1.5,
  EXPLORE: (base) => base * 1.0,
  CRAFT: (base) => base * 1.2,
  STORY: (base) => base * 2.0,
};

class Quest {
  constructor({ id, title, description, type, difficulty, xpReward, isActive, createdAt }) {
    this.id = id || uuidv4();
    this.title = title;
    this.description = description;
    this.type = type || 'EXPLORE';
    this.difficulty = difficulty || 1;
    this.xpReward = xpReward || Quest.calculateXpReward(type, difficulty);
    this.isActive = isActive !== undefined ? isActive : true;
    this.createdAt = createdAt || new Date().toISOString();
  }

  // Strategy Pattern applied: reward depends on quest type
  static calculateXpReward(type, difficulty) {
    const baseXp = difficulty * 50;
    const strategy = REWARD_STRATEGIES[type] || REWARD_STRATEGIES['EXPLORE'];
    return Math.floor(strategy(baseXp));
  }

  static validate({ title, type, difficulty }) {
    if (!title || title.trim().length < 3) throw new Error('Quest title must be at least 3 characters');
    if (!REWARD_STRATEGIES[type]) throw new Error(`Invalid quest type: ${type}`);
    if (!difficulty || difficulty < 1 || difficulty > 10) throw new Error('Difficulty must be between 1 and 10');
  }

  toJSON() {
    return { id: this.id, title: this.title, description: this.description,
      type: this.type, difficulty: this.difficulty, xpReward: this.xpReward,
      isActive: this.isActive, createdAt: this.createdAt };
  }
}

module.exports = Quest;
