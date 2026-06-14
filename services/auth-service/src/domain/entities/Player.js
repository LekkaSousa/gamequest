
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

class Player {
  constructor({ id, username, email, passwordHash, level, xp, createdAt }) {
    this.id = id || uuidv4();
    this.username = username;
    this.email = email;
    this.passwordHash = passwordHash;
    this.level = level || 1;
    this.xp = xp || 0;
    this.createdAt = createdAt || new Date().toISOString();
  }

  static async create({ username, email, password }) {
    Player.validateUsername(username);
    Player.validateEmail(email);
    Player.validatePassword(password);

    const passwordHash = await bcrypt.hash(password, 10);
    return new Player({ username, email, passwordHash });
  }

  async verifyPassword(plainPassword) {
    return bcrypt.compare(plainPassword, this.passwordHash);
  }

  gainXp(amount) {
    if (amount <= 0) throw new Error('XP amount must be positive');
    this.xp += amount;
    this.level = Player.calculateLevel(this.xp);
  }

  static calculateLevel(xp) {
    return Math.floor(Math.sqrt(xp / 100)) + 1;
  }

  static validateUsername(username) {
    if (!username || username.length < 3 || username.length > 20) {
      throw new Error('Username must be between 3 and 20 characters');
    }
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
      throw new Error('Username must contain only letters, numbers, and underscores');
    }
  }

  static validateEmail(email) {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('Invalid email address');
    }
  }

  static validatePassword(password) {
    if (!password || password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }
  }

  toPublicJSON() {
    return {
      id: this.id,
      username: this.username,
      email: this.email,
      level: this.level,
      xp: this.xp,
      createdAt: this.createdAt,
    };
  }
}

module.exports = Player;
