
const request = require('supertest');
const app = require('../../server');

describe('Feature: Player Authentication', () => {
  describe('Scenario: Player registers with valid data', () => {
    it('Given valid username, email and password / When POST /auth/register / Then returns 201 with player data', async () => {
      
      const validPlayer = { username: 'bddplayer', email: 'bdd@quest.com', password: 'bddpass123' };
      
      
      const response = await request(app).post('/auth/register').send(validPlayer);
      
      
      expect(response.status).toBe(201);
      expect(response.body.player.username).toBe('bddplayer');
      expect(response.body.player.level).toBe(1);
    });
  });

  describe('Scenario: Player registers with duplicate email', () => {
    it('Given an already registered email / When POST /auth/register / Then returns 400 with error', async () => {
      
      await request(app).post('/auth/register').send({ username: 'first', email: 'dup@quest.com', password: '123456' });
      
      
      const response = await request(app).post('/auth/register')
        .send({ username: 'second', email: 'dup@quest.com', password: '123456' });
      
      
      expect(response.status).toBe(400);
      expect(response.body.error).toContain('Email already in use');
    });
  });

  describe('Scenario: Player logs in with valid credentials', () => {
    it('Given a registered player / When POST /auth/login / Then returns JWT token', async () => {
      
      await request(app).post('/auth/register').send({ username: 'logintest', email: 'login@quest.com', password: 'mypass123' });
      
      
      const response = await request(app).post('/auth/login').send({ email: 'login@quest.com', password: 'mypass123' });
      
      
      expect(response.status).toBe(200);
      expect(response.body.token).toBeDefined();
      expect(response.body.player.username).toBe('logintest');
    });
  });

  describe('Scenario: Player logs in with wrong password', () => {
    it('Given wrong credentials / When POST /auth/login / Then returns 401', async () => {
    
      const response = await request(app).post('/auth/login').send({ email: 'x@x.com', password: 'wrongpass' });
      
      
      expect(response.status).toBe(401);
    });
  });
});
