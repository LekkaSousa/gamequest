class GetProfileUseCase {
  constructor(playerRepository) {
    this.playerRepository = playerRepository;
  }

  async execute(playerId) {
    const player = await this.playerRepository.findById(playerId);
    if (!player) throw new Error('Player not found');
    return player.toPublicJSON();
  }
}

module.exports = GetProfileUseCase;
