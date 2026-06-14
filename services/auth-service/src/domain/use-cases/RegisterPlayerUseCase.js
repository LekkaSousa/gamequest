
class RegisterPlayerUseCase {
  constructor(playerRepository) {
    this.playerRepository = playerRepository;
  }

  async execute({ username, email, password }) {
    const existingEmail = await this.playerRepository.findByEmail(email);
    if (existingEmail) throw new Error('Email already in use');

    const existingUsername = await this.playerRepository.findByUsername(username);
    if (existingUsername) throw new Error('Username already taken');

    const Player = require('../entities/Player');
    const player = await Player.create({ username, email, password });
    await this.playerRepository.save(player);

    return player.toPublicJSON();
  }
}

module.exports = RegisterPlayerUseCase;
