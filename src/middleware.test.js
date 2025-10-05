import {describe, it, expect, afterAll} from 'vitest';
import request from 'supertest';
import {app, server} from './server.mjs';

describe('Express Server with Templates - Tests', () => {
  afterAll((done) => {server.close(done);});

  describe('Root Route', () => {
    it('should respond with HTML template', async () => {
      const response = await request(app).get('/').expect(200);
      expect(response.text).toContain('Express з PUG та EJS шаблонізаторами');
      expect(response.headers['x-session-id']).toBeDefined();
    });
  });

  describe('Users Routes (PUG)', () => {
    it('should render users list', async () => {
      const response = await request(app).get('/users').expect(200);
      expect(response.text).toContain('Список користувачів');
      expect(response.text).toContain('Іван Петренко');
    });

    it('should render user details', async () => {
      const response = await request(app).get('/users/1').expect(200);
      expect(response.text).toContain('ipetrenko@gmail.com');
    });
  });

  describe('Articles Routes (EJS)', () => {
    it('should render articles list', async () => {
      const response = await request(app).get('/articles').expect(200);
      expect(response.text).toContain('Список статей');
      expect(response.text).toContain('Exploring ES6');
    });

    it('should render article details', async () => {
      const response = await request(app).get('/articles/1').expect(200);
      expect(response.text).toContain('Dr. Axel Rauschmayer');
    });
  });

  describe('Middleware', () => {
    it('should handle 404 errors', async () => {
      const response = await request(app).get('/nonexistent').expect(404);
      expect(response.text).toContain('Not Found');
    });

    it('should serve static files', async () => {
      await request(app).get('/public/css/styles.css').expect(200);
    });

    it('should create sessions', async () => {
      const res1 = await request(app).get('/');
      const res2 = await request(app).get('/');
      expect(res1.headers['x-session-id']).not.toBe(res2.headers['x-session-id']);
    });
  });
});
