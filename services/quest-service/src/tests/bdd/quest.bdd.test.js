/**
 * BDD Scenarios for Quest Service
 */
const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../../server');

const JWT_SECRET = process.env.JWT_SECRET || 'gamequest-dev-secret-2024';
const mockToken = jwt.sign({ id: 'player-bdd-1', username: 'bddplayer' }, JWT_SECRET, { expiresIn: '1h' });
const authHeader = { Authorization: `Bearer ${mockToken}` };

describe('Feature: Quest Management', () => {
  describe('Scenario: Player views available quests', () => {
    it('Given an authenticated player / When GET /quests / Then receives list of active quests', async () => {
      const res = await request(app).get('/quests').set(authHeader);
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
      expect(res.body[0]).toHaveProperty('xpReward');
    });
  });

  describe('Scenario: Player starts a quest', () => {
    it('Given an authenticated player and a valid questId / When POST /quests/start / Then quest is in progress', async () => {
      const questsRes = await request(app).get('/quests').set(authHeader);
      const questId = questsRes.body[0].id;

      const res = await request(app).post('/quests/start').set(authHeader).send({ questId });
      expect(res.status).toBe(201);
      expect(res.body.playerQuest.status).toBe('IN_PROGRESS');
    });
  });

  describe('Scenario: Player completes a quest', () => {
    it('Given a quest in progress / When POST /quests/complete / Then earns XP', async () => {
      const questsRes = await request(app).get('/quests').set(authHeader);
      const questId = questsRes.body[1].id;

      await request(app).post('/quests/start').set(authHeader).send({ questId });
      const res = await request(app).post('/quests/complete').set(authHeader).send({ questId });

      expect(res.status).toBe(200);
      expect(res.body.xpEarned).toBeGreaterThan(0);
      expect(res.body.playerQuest.status).toBe('COMPLETED');
    });
  });

  describe('Scenario: Unauthenticated player tries to access quests', () => {
    it('Given no token / When GET /quests / Then returns 401', async () => {
      const res = await request(app).get('/quests');
      expect(res.status).toBe(401);
    });
  });
});
