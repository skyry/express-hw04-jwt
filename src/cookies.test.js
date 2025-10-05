import {describe, it, expect, afterAll} from 'vitest';
import request from 'supertest';
import {app, server} from './server.mjs';

describe('Функціональність cookies та налаштувань', () => {
  afterAll((done) => { 
    server.close(done); 
  });

  describe('Сторінка налаштувань', () => {
    it('повинна відображати сторінку налаштувань', async () => {
      const response = await request(app)
        .get('/settings')
        .expect(200);
      
      expect(response.text).toContain('Налаштування користувача');
      expect(response.text).toContain('Вибір теми оформлення');
      expect(response.headers['content-type']).toMatch(/text\/html/);
    });

    it('повинна відображати тему за замовчуванням (light)', async () => {
      const response = await request(app)
        .get('/settings')
        .expect(200);
      
      expect(response.text).toContain('light');
      expect(response.text).toContain('Поточна тема');
    });
  });

  describe('Збереження теми через cookies', () => {
    it('повинен зберігати валідну тему', async () => {
      const response = await request(app)
        .post('/settings/theme')
        .send({ theme: 'dark' })
        .expect(302); // Редірект
      
      expect(response.headers.location).toBe('/settings?message=%D0%A2%D0%B5%D0%BC%D1%83%20%D1%83%D1%81%D0%BF%D1%96%D1%88%D0%BD%D0%BE%20%D0%B7%D0%B1%D0%B5%D1%80%D0%B5%D0%B6%D0%B5%D0%BD%D0%BE');
      expect(response.headers['set-cookie']).toBeDefined();
      expect(response.headers['set-cookie'][0]).toContain('theme=dark');
    });

    it('повинен відхиляти невалідну тему', async () => {
      const response = await request(app)
        .post('/settings/theme')
        .send({ theme: 'invalid-theme' })
        .expect(302);
      
      expect(response.headers.location).toBe('/settings?message=%D0%9D%D0%B5%D0%B2%D0%B0%D0%BB%D1%96%D0%B4%D0%BD%D0%B0%20%D1%82%D0%B5%D0%BC%D0%B0');
    });

    it('повинен читати збережену тему з cookies', async () => {
      const agent = request.agent(app);
      
      // Спочатку зберігаємо тему
      await agent
        .post('/settings/theme')
        .send({ theme: 'blue' })
        .expect(302);
      
      // Потім перевіряємо, чи вона застосовується
      const response = await agent
        .get('/settings')
        .expect(200);
      
      expect(response.text).toContain('blue');
      expect(response.text).toContain('theme-blue');
    });
  });

  describe('Скидання налаштувань', () => {
    it('повинен скидати cookie при переході на /settings/reset', async () => {
      const agent = request.agent(app);
      
      // Спочатку встановлюємо тему
      await agent
        .post('/settings/theme')
        .send({ theme: 'green' })
        .expect(302);
      
      // Потім скидаємо
      const response = await agent
        .get('/settings/reset')
        .expect(302);
      
      expect(response.headers.location).toBe('/settings?message=%D0%9D%D0%B0%D0%BB%D0%B0%D1%88%D1%82%D1%83%D0%B2%D0%B0%D0%BD%D0%BD%D1%8F%20%D1%81%D0%BA%D0%B8%D0%BD%D1%83%D1%82%D0%BE');
      expect(response.headers['set-cookie']).toBeDefined();
      expect(response.headers['set-cookie'][0]).toContain('theme=;');
    });
  });

  describe('Застосування теми до шаблонів', () => {
    it('повинен застосовувати тему до PUG шаблонів', async () => {
      const agent = request.agent(app);
      
      // Встановлюємо тему
      await agent
        .post('/settings/theme')
        .send({ theme: 'dark' })
        .expect(302);
      
      // Перевіряємо PUG сторінку
      const response = await agent
        .get('/users')
        .expect(200);
      
      expect(response.text).toContain('theme-dark');
    });

    it('повинен застосовувати тему до EJS шаблонів', async () => {
      const agent = request.agent(app);
      
      // Встановлюємо тему
      await agent
        .post('/settings/theme')
        .send({ theme: 'blue' })
        .expect(302);
      
      // Перевіряємо EJS сторінку
      const response = await agent
        .get('/articles')
        .expect(200);
      
      expect(response.text).toContain('theme-blue');
    });

    it('повинен використовувати тему за замовчуванням, якщо cookie відсутній', async () => {
      const response = await request(app)
        .get('/')
        .expect(200);
      
      expect(response.text).toContain('theme-light');
    });
  });

  describe('Навігація з налаштувань', () => {
    it('повинен містити посилання на налаштування в навігації', async () => {
      const response = await request(app)
        .get('/')
        .expect(200);
      
      expect(response.text).toContain('href="/settings"');
      expect(response.text).toContain('Налаштування');
    });
  });
});