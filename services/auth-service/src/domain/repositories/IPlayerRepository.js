
class IPlayerRepository {
  async findById(id) { throw new Error('Not implemented'); }
  async findByEmail(email) { throw new Error('Not implemented'); }
  async findByUsername(username) { throw new Error('Not implemented'); }
  async save(player) { throw new Error('Not implemented'); }
  async findAll() { throw new Error('Not implemented'); }
}

module.exports = IPlayerRepository;
