import {describe, it, expect, afterAll} from 'vitest';
import request from 'supertest';
import {app, server} from './server.mjs';

describe('JWT Аутентифікація та авторизація', () => {
  afterAll((done) => { 
    server.close(done); 
  });

  describe('Сторінки аутентифікації', () => {
    it('повинна відображати сторінку входу', async () => {
      const response = await request(app)
        .get('/auth/login')
        .expect(200);
      
      expect(response.text).toContain('Вхід до системи');
      expect(response.text).toContain('admin@gmail.com');
      expect(response.headers['content-type']).toMatch(/text\/html/);
    });

    it('повинна відображати сторінку реєстрації', async () => {
      const response = await request(app)
        .get('/auth/register')
        .expect(200);
      
      expect(response.text).toContain('Реєстрація');
      expect(response.text).toContain('confirmPassword');
    });
  });

  describe('Процес входу', () => {
    it('повинен дозволити вхід з валідними даними (admin)', async () => {
      const response = await request(app)
        .post('/auth/login')
        .send({
          email: 'admin@gmail.com',
          password: 'admin123'
        })
        .expect(302);
      
      expect(response.headers.location).toBe('/dashboard?message=%D0%A3%D1%81%D0%BF%D1%96%D1%88%D0%BD%D0%B8%D0%B9%20%D0%B2%D1%85%D1%96%D0%B4%20%D0%B4%D0%BE%20%D1%81%D0%B8%D1%81%D1%82%D0%B5%D0%BC%D0%B8');
      expect(response.headers['set-cookie']).toBeDefined();
      expect(response.headers['set-cookie'][0]).toContain('authToken=');
      expect(response.headers['set-cookie'][0]).toContain('HttpOnly');
    });

    it('повинен дозволити вхід з валідними даними (user)', async () => {
      const response = await request(app)
        .post('/auth/login')
        .send({
          email: 'user@gmail.com',
          password: 'user123'
        })
        .expect(302);
      
      expect(response.headers.location).toBe('/dashboard?message=%D0%A3%D1%81%D0%BF%D1%96%D1%88%D0%BD%D0%B8%D0%B9%20%D0%B2%D1%85%D1%96%D0%B4%20%D0%B4%D0%BE%20%D1%81%D0%B8%D1%81%D1%82%D0%B5%D0%BC%D0%B8');
      expect(response.headers['set-cookie']).toBeDefined();
    });

    it('повинен відхиляти невалідні дані входу', async () => {
      const response = await request(app)
        .post('/auth/login')
        .send({
          email: 'wrong@example.com',
          password: 'wrongpassword'
        })
        .expect(302);
      
      expect(response.headers.location).toContain('/auth/login?error=');
    });

    it('повинен відхиляти порожні дані', async () => {
      const response = await request(app)
        .post('/auth/login')
        .send({})
        .expect(302);
      
      expect(response.headers.location).toContain('%D0%92%D0%B2%D0%B5%D0%B4%D1%96%D1%82%D1%8C%20email%20%D1%82%D0%B0%20%D0%BF%D0%B0%D1%80%D0%BE%D0%BB%D1%8C');
    });
  });

  describe('Процес реєстрації', () => {
    it('повинен дозволити реєстрацію з валідними даними', async () => {
      const response = await request(app)
        .post('/auth/register')
        .send({
          email: 'newuser@gmail.com',
          password: 'password123',
          confirmPassword: 'password123',
          name: 'Новий користувач'
        })
        .expect(302);
      
      expect(response.headers.location).toBe('/auth/login?message=%D0%A0%D0%B5%D1%94%D1%81%D1%82%D1%80%D0%B0%D1%86%D1%96%D1%8F%20%D1%83%D1%81%D0%BF%D1%96%D1%88%D0%BD%D0%B0.%20%D0%A3%D0%B2%D1%96%D0%B9%D0%B4%D1%96%D1%82%D1%8C%20%D0%B4%D0%BE%20%D1%81%D0%B8%D1%81%D1%82%D0%B5%D0%BC%D0%B8');
    });

    it('повинен відхиляти реєстрацію з неспівпадаючими паролями', async () => {
      const response = await request(app)
        .post('/auth/register')
        .send({
          email: 'test@example.com',
          password: 'password123',
          confirmPassword: 'different123',
          name: 'Тест користувач'
        })
        .expect(302);
      
      expect(response.headers.location).toContain('%D0%9F%D0%B0%D1%80%D0%BE%D0%BB%D1%96%20%D0%BD%D0%B5%20%D1%81%D0%BF%D1%96%D0%B2%D0%BF%D0%B0%D0%B4%D0%B0%D1%8E%D1%82%D1%8C');
    });

    it('повинен відхиляти дублікат email', async () => {
      const response = await request(app)
        .post('/auth/register')
        .send({
          email: 'admin@gmail.com',
          password: 'password123',
          confirmPassword: 'password123',
          name: 'Дублікат'
        })
        .expect(302);
      
      expect(response.headers.location).toContain('%D0%B2%D0%B6%D0%B5%20%D1%96%D1%81%D0%BD%D1%83%D1%94');
    });
  });

  describe('Захищені роути Dashboard', () => {
    it('повинен перенаправляти неавторизованих користувачів', async () => {
      const response = await request(app)
        .get('/dashboard')
        .expect(302);
      
      expect(response.headers.location).toContain('/auth/login');
    });

    it('повинен дозволити доступ авторизованим користувачам', async () => {
      const agent = request.agent(app);
      
      // Логінимося
      await agent
        .post('/auth/login')
        .send({
          email: 'admin@gmail.com',
          password: 'admin123'
        })
        .expect(302);
      
      // Переходимо на dashboard
      const response = await agent
        .get('/dashboard')
        .expect(200);
      
      expect(response.text).toContain('Вітаємо, Адміністратор');
      expect(response.text).toContain('Панель управління');
    });

    it('повинен показувати профіль користувача', async () => {
      const agent = request.agent(app);
      
      await agent
        .post('/auth/login')
        .send({
          email: 'user@gmail.com',
          password: 'user123'
        })
        .expect(302);
      
      const response = await agent
        .get('/dashboard/profile')
        .expect(200);
      
      expect(response.text).toContain('Мій профіль');
      expect(response.text).toContain('user@gmail.com');
    });
  });

  describe('Контроль ролей', () => {
    it('повинен дозволити доступ адміну до управління користувачами', async () => {
      const agent = request.agent(app);
      
      await agent
        .post('/auth/login')
        .send({
          email: 'admin@gmail.com',
          password: 'admin123'
        })
        .expect(302);
      
      const response = await agent
        .get('/dashboard/users')
        .expect(200);
      
      expect(response.text).toContain('Управління користувачами');
    });

    it('повинен заборонити доступ звичайному користувачу до управління користувачами', async () => {
      const agent = request.agent(app);
      
      await agent
        .post('/auth/login')
        .send({
          email: 'user@gmail.com',
          password: 'user123'
        })
        .expect(302);
      
      await agent
        .get('/dashboard/users')
        .expect(403);
    });
  });

  describe('API endpoints', () => {
    it('повинен повертати профіль через API з валідним токеном', async () => {
      const agent = request.agent(app);
      
      await agent
        .post('/auth/login')
        .send({
          email: 'admin@gmail.com',
          password: 'admin123'
        })
        .expect(302);
      
      const response = await agent
        .get('/auth/profile')
        .expect(200);
      
      expect(response.body.user).toBeDefined();
      expect(response.body.user.email).toBe('admin@gmail.com');
      expect(response.body.user.role).toBe('admin');
    });

    it('повинен відхиляти API запити без токена', async () => {
      const response = await request(app)
        .get('/auth/profile')
        .expect(401);
      
      expect(response.body.error).toContain('Token not provided');
    });
  });

  describe('Вихід з системи', () => {
    it('повинен очищати cookie при виході', async () => {
      const agent = request.agent(app);
      
      await agent
        .post('/auth/login')
        .send({
          email: 'admin@gmail.com',
          password: 'admin123'
        })
        .expect(302);
      
      const response = await agent
        .get('/auth/logout')
        .expect(302);
      
      expect(response.headers.location).toContain('/auth/login');
      expect(response.headers['set-cookie']).toBeDefined();
      expect(response.headers['set-cookie'][0]).toContain('authToken=;');
    });
  });
});