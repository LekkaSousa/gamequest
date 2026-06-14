const IRankingRepository = require('../../domain/repositories/IRankingRepository');

class InMemoryRankingRepository extends IRankingRepository {
  constructor() {
    super();
    this.entries = new Map();
  }
  async findByPlayerId(playerId) {
    return Array.from(this.entries.values()).find(e => e.playerId === playerId) || null;
  }
  async findTopN(n) {
    return Array.from(this.entries.values())
      .sort((a, b) => b.totalXp - a.totalXp)
      .slice(0, n);
  }
  async save(entry) { this.entries.set(entry.playerId, entry); return entry; }
  async findAll() {
    return Array.from(this.entries.values()).sort((a, b) => b.totalXp - a.totalXp);
  }
}
module.exports = InMemoryRankingRepository;
