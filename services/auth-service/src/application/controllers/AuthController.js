
class AuthController {
  constructor(registerUseCase, loginUseCase, getProfileUseCase) {
    this.registerUseCase = registerUseCase;
    this.loginUseCase = loginUseCase;
    this.getProfileUseCase = getProfileUseCase;
  }

  async register(req, res) {
    try {
      const { username, email, password } = req.body;
      if (!username || !email || !password) {
        return res.status(400).json({ error: 'username, email and password are required' });
      }
      const player = await this.registerUseCase.execute({ username, email, password });
      return res.status(201).json({ message: 'Player registered successfully', player });
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ error: 'email and password are required' });
      }
      const result = await this.loginUseCase.execute({ email, password });
      return res.status(200).json(result);
    } catch (error) {
      return res.status(401).json({ error: error.message });
    }
  }

  async getProfile(req, res) {
    try {
      const player = await this.getProfileUseCase.execute(req.player.id);
      return res.status(200).json(player);
    } catch (error) {
      return res.status(404).json({ error: error.message });
    }
  }
}

module.exports = AuthController;
