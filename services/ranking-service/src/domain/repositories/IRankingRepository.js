class IRankingRepository {
  async findByPlayerId(playerId) { throw new Error('Not implemented'); }
  async findTopN(n) { throw new Error('Not implemented'); }
  async save(entry) { throw new Error('Not implemented'); }
  async findAll() { throw new Error('Not implemented'); }
}
module.exports = IRankingRepository;
