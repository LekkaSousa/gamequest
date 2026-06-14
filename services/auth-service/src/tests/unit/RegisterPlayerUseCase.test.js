const RegisterPlayerUseCase = require('../../domain/use-cases/RegisterPlayerUseCase');
const InMemoryPlayerRepository = require('../../infrastructure/database/InMemoryPlayerRepository');

describe('RegisterPlayerUseCase - TDD', () => {
  let useCase;
  let repository;

  beforeEach(() => {
    repository = new InMemoryPlayerRepository();
    useCase = new RegisterPlayerUseCase(repository);
  });

  it('should register a new player successfully', async () => {
    const result = await useCase.execute({
      username: 'warrior',
      email: 'warrior@quest.com',
      password: 'swordmaster'
    });
    expect(result.username).toBe('warrior');
    expect(result.email).toBe('warrior@quest.com');
    expect(result.id).toBeDefined();
  });

  it('should throw error if email already exists', async () => {
    await useCase.execute({ username: 'warrior', email: 'dupe@quest.com', password: '123456' });
    await expect(useCase.execute({ username: 'warrior2', email: 'dupe@quest.com', password: '123456' }))
      .rejects.toThrow('Email already in use');
  });

  it('should throw error if username already exists', async () => {
    await useCase.execute({ username: 'mage', email: 'mage@quest.com', password: '123456' });
    await expect(useCase.execute({ username: 'mage', email: 'mage2@quest.com', password: '123456' }))
      .rejects.toThrow('Username already taken');
  });
});
