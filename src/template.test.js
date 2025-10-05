import {describe, it, expect, afterAll} from 'vitest';
import request from 'supertest';
import {app, server} from './server.mjs';

describe('Express Server з PUG та EJS шаблонізаторами', () => {
  afterAll((done) => { 
    server.close(done); 
  });

  describe('Головна сторінка', () => {
    it('повинна відповідати на GET /', async () => {
      const response = await request(app)
        .get('/')
        .expect(200);
      
      expect(response.text).toContain('Express з PUG та EJS шаблонізаторами');
      expect(response.headers['content-type']).toMatch(/text\/html/);
    });

    it('повинна містити favicon теги', async () => {
      const response = await request(app)
        .get('/')
        .expect(200);
      
      expect(response.text).toContain('rel="icon"');
      expect(response.text).toContain('href="/public/favicon.ico"');
      expect(response.text).toContain('rel="shortcut icon"');
    });
  });

  describe('Користувачі (PUG)', () => {
    it('повинна рендерити список користувачів', async () => {
      const response = await request(app)
        .get('/users')
        .expect(200);
      
      expect(response.text).toContain('Список користувачів');
      expect(response.text).toContain('Іван Петренко');
      expect(response.text).toContain('rel="icon"');
      expect(response.text).toContain('href="/public/favicon.ico"');
      expect(response.headers['content-type']).toMatch(/text\/html/);
    });

    it('повинна рендерити деталі користувача', async () => {
      const response = await request(app)
        .get('/users/1')
        .expect(200);
      
      expect(response.text).toContain('Іван Петренко');
      expect(response.text).toContain('ipetrenko@gmail.com');
    });

    it('повинна повертати 404 для неіснуючого користувача', async () => {
      const response = await request(app)
        .get('/users/999')
        .expect(404);
      
      expect(response.text).toContain('Користувач не знайдений');
    });
  });

  describe('Статті (EJS)', () => {
    it('повинна рендерити список статей', async () => {
      const response = await request(app)
        .get('/articles')
        .expect(200);
      
      expect(response.text).toContain('Список статей');
      expect(response.text).toContain('Exploring ES6 and Beyond');
      expect(response.text).toContain('rel="icon"');
      expect(response.text).toContain('href="/public/favicon.ico"');
      expect(response.headers['content-type']).toMatch(/text\/html/);
    });

    it('повинна рендерити деталі статті', async () => {
      const response = await request(app)
        .get('/articles/1')
        .expect(200);
      
      expect(response.text).toContain('Exploring ES6 and Beyond');
      expect(response.text).toContain('Dr. Axel Rauschmayer');
    });

    it('повинна повертати 404 для неіснуючої статті', async () => {
      const response = await request(app)
        .get('/articles/999')
        .expect(404);
      
      expect(response.text).toContain('не знайдена');
    });
  });

  describe('Статичні файли', () => {
    it('повинна сервірувати CSS файли', async () => {
      const response = await request(app)
        .get('/public/css/styles.css')
        .expect(200);
      
      expect(response.headers['content-type']).toMatch(/text\/css/);
      expect(response.text).toContain('body');
    });

    it('повинен сервірувати favicon.ico', async () => {
      const response = await request(app)
        .get('/favicon.ico')
        .expect(200);
      
      expect(response.headers['content-type']).toMatch(/image/);
    });

    it('повинен сервірувати favicon.ico через public', async () => {
      const response = await request(app)
        .get('/public/favicon.ico')
        .expect(200);
      
      expect(response.headers['content-type']).toMatch(/image/);
    });
  });

  describe('404 помилки', () => {
    it('повинна повертати 404 для неіснуючих маршрутів', async () => {
      await request(app)
        .get('/nonexistent')
        .expect(404);
    });
  });
});