const { v4: uuidv4 } = require('uuid');

// Composite Pattern: Ranking composed of multiple entries
class RankingEntry {
  constructor({ id, playerId, username, totalXp, questsCompleted, level, updatedAt }) {
    this.id = id || uuidv4();
    this.playerId = playerId;
    this.username = username;
    this.totalXp = totalXp || 0;
    this.questsCompleted = questsCompleted || 0;
    this.level = level || 1;
    this.updatedAt = updatedAt || new Date().toISOString();
  }

  addXp(amount, questsIncrement = 1) {
    if (amount < 0) throw new Error('XP cannot be negative');
    this.totalXp += amount;
    this.questsCompleted += questsIncrement;
    this.level = RankingEntry.calculateLevel(this.totalXp);
    this.updatedAt = new Date().toISOString();
  }

  static calculateLevel(xp) {
    return Math.floor(Math.sqrt(xp / 100)) + 1;
  }

  toJSON() {
    return { id: this.id, playerId: this.playerId, username: this.username,
      totalXp: this.totalXp, questsCompleted: this.questsCompleted, level: this.level, updatedAt: this.updatedAt };
  }
}

module.exports = RankingEntry;
