import {Router} from 'express';
import {authenticateJWTWeb} from '../middleware/jwt.mjs';
import {findUserById} from '../services/userService.mjs';

const dashboardRouter = Router();

// Всі роути dashboard потребують аутентифікації
dashboardRouter.use(authenticateJWTWeb);

// Middleware для перевірки прав адміністратора
function requireAdmin(req, res, next) {
    if (req.user && req.user.role === 'admin') {
        return next();
    }
    return res.status(403).send('Access denied. Admin privileges required.');
}

// GET /dashboard - головна сторінка dashboard
dashboardRouter.get('/', (req, res) => {
    res.render('dashboard/index', {
        title: 'Панель управління',
        user: req.user,
        message: req.query.message || null
    });
});

// GET /dashboard/profile - профіль користувача
dashboardRouter.get('/profile', async (req, res) => {
    const user = await findUserById(req.user.id);
    
    res.render('dashboard/profile', {
        title: 'Мій профіль',
        user: req.user,
        userDetails: user
    });
});

// GET /dashboard/users - управління користувачами (тільки для адмінів)
dashboardRouter.get('/users', requireAdmin, (req, res) => {
    // Mock users data for testing
    const users = [
        { id: 1, name: 'Іван Петренко', email: 'ipetrenko@gmail.com', role: 'admin', createdAt: new Date() },
        { id: 2, name: 'Марія Коваленко', email: 'mkovalenko@gmail.com', role: 'user', createdAt: new Date() },
        { id: 3, name: 'Олексій Сидоренко', email: 'osydorenko@gmail.com', role: 'user', createdAt: new Date() }
    ];
    
    res.render('dashboard/users', {
        title: 'Управління користувачами',
        user: req.user,
        currentUser: req.user,
        users: users
    });
});

export {dashboardRouter};