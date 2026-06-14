
const IPlayerRepository = require('../../domain/repositories/IPlayerRepository');

class InMemoryPlayerRepository extends IPlayerRepository {
  constructor() {
    super();
    this.players = new Map();
  }

  async findById(id) {
    return this.players.get(id) || null;
  }

  async findByEmail(email) {
    for (const player of this.players.values()) {
      if (player.email === email) return player;
    }
    return null;
  }

  async findByUsername(username) {
    for (const player of this.players.values()) {
      if (player.username === username) return player;
    }
    return null;
  }

  async save(player) {
    this.players.set(player.id, player);
    return player;
  }

  async findAll() {
    return Array.from(this.players.values());
  }
}

module.exports = InMemoryPlayerRepository;
