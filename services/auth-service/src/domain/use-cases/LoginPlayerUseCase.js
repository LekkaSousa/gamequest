
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'gamequest-dev-secret-2024';

class LoginPlayerUseCase {
  constructor(playerRepository) {
    this.playerRepository = playerRepository;
  }

  async execute({ email, password }) {
    const player = await this.playerRepository.findByEmail(email);
    if (!player) throw new Error('Invalid credentials');

    const isValid = await player.verifyPassword(password);
    if (!isValid) throw new Error('Invalid credentials');

    const token = jwt.sign(
      { id: player.id, username: player.username },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return { token, player: player.toPublicJSON() };
  }
}

module.exports = LoginPlayerUseCase;
