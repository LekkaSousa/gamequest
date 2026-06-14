const { v4: uuidv4 } = require('uuid');

// Observer Pattern support: tracks player-quest relationship and state changes
class PlayerQuest {
  constructor({ id, playerId, questId, status, startedAt, completedAt, xpEarned }) {
    this.id = id || uuidv4();
    this.playerId = playerId;
    this.questId = questId;
    this.status = status || 'IN_PROGRESS'; // IN_PROGRESS | COMPLETED | ABANDONED
    this.startedAt = startedAt || new Date().toISOString();
    this.completedAt = completedAt || null;
    this.xpEarned = xpEarned || 0;
  }

  complete(xpReward) {
    if (this.status !== 'IN_PROGRESS') throw new Error('Quest is not in progress');
    this.status = 'COMPLETED';
    this.completedAt = new Date().toISOString();
    this.xpEarned = xpReward;
  }

  abandon() {
    if (this.status !== 'IN_PROGRESS') throw new Error('Quest is not in progress');
    this.status = 'ABANDONED';
  }

  toJSON() {
    return { id: this.id, playerId: this.playerId, questId: this.questId,
      status: this.status, startedAt: this.startedAt, completedAt: this.completedAt, xpEarned: this.xpEarned };
  }
}

module.exports = PlayerQuest;
