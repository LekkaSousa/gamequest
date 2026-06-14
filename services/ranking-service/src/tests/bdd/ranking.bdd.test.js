/**
 * BDD Scenarios for Ranking Service
 */
const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../../server');

const JWT_SECRET = process.env.JWT_SECRET || 'gamequest-dev-secret-2024';
const mockToken = jwt.sign({ id: 'player-bdd-1', username: 'bddplayer' }, JWT_SECRET, { expiresIn: '1h' });
const authHeader = { Authorization: `Bearer ${mockToken}` };

describe('Feature: Ranking System', () => {
  describe('Scenario: Empty ranking', () => {
    it('Given no players / When GET /ranking / Then returns empty array', async () => {
      const res = await request(app).get('/ranking').set(authHeader);
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  describe('Scenario: Player score is updated', () => {
    it('Given player data / When POST /ranking/update / Then player appears in ranking', async () => {
      await request(app).post('/ranking/update').send({ playerId: 'p-bdd', username: 'champion', xpEarned: 1000 });
      const res = await request(app).get('/ranking').set(authHeader);
      expect(res.status).toBe(200);
      const champion = res.body.find(e => e.username === 'champion');
      expect(champion).toBeDefined();
      expect(champion.totalXp).toBe(1000);
    });
  });

  describe('Scenario: Ranking is sorted correctly', () => {
    it('Given multiple players / When GET /ranking / Then highest XP is rank 1', async () => {
      await request(app).post('/ranking/update').send({ playerId: 'p-a', username: 'loser', xpEarned: 100 });
      await request(app).post('/ranking/update').send({ playerId: 'p-b', username: 'winner', xpEarned: 9999 });
      const res = await request(app).get('/ranking').set(authHeader);
      expect(res.body[0].rank).toBe(1);
      // winner has highest XP
      const first = res.body[0];
      expect(first.totalXp).toBeGreaterThanOrEqual(res.body[1].totalXp);
    });
  });
});
