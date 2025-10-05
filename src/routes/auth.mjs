import {Router} from 'express';
import {authenticateUser, createUser, findUserByEmail} from '../services/userService.mjs';
import {generateToken, redirectIfAuthenticated} from '../middleware/jwt.mjs';

const authRouter = Router();

// GET /auth/login - сторінка входу
authRouter.get('/login', redirectIfAuthenticated, (req, res) => {
    res.render('auth/login', {
        title: 'Вхід до системи',
        message: req.query.message || null,
        error: req.query.error || null
    });
});

// POST /auth/login - обробка входу
authRouter.post('/login', redirectIfAuthenticated, async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Валідація
        if (!email || !password) {
            return res.redirect('/auth/login?error=Введіть email та пароль');
        }
        
        console.log(`Login attempt for email: ${email}`);
        
        // Аутентифікація
        const user = await authenticateUser(email, password);
        
        console.log(`User authenticated successfully: ${user.email}, role: ${user.role}`);
        
        // Генерація JWT токена
        const token = generateToken({
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role
        });
        
        // Збереження токена в httpOnly cookie
        res.cookie('authToken', token, {
            httpOnly: true,
            secure: false, // Для HTTPS встановити true
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000
        });
        
        console.log(`User logged in: ${user.email}`);
        
        res.redirect('/dashboard?message=Успішний вхід до системи');
        
    } catch (error) {
        console.error('Login error:', error.message);
        res.redirect(`/auth/login?error=${encodeURIComponent(error.message)}`);
    }
});

// GET /auth/register - сторінка реєстрації
authRouter.get('/register', redirectIfAuthenticated, (req, res) => {
    res.render('auth/register', {
        title: 'Реєстрація',
        message: req.query.message || null,
        error: req.query.error || null
    });
});

// POST /auth/register - обробка реєстрації
authRouter.post('/register', redirectIfAuthenticated, async (req, res) => {
    try {
        const { email, password, confirmPassword, name } = req.body;
        
        // Валідація
        if (!email || !password || !name) {
            return res.redirect('/auth/register?error=Всі поля обов\'язкові');
        }
        
        if (password !== confirmPassword) {
            return res.redirect('/auth/register?error=Паролі не співпадають');
        }
        
        if (password.length < 6) {
            return res.redirect('/auth/register?error=Пароль повинен містити мінімум 6 символів');
        }
        
        // Перевірка, чи не існує користувач
        if (await findUserByEmail(email)) {
            return res.redirect('/auth/register?error=Користувач з таким email вже існує');
        }
        
        // Створення користувача
        const user = await createUser({
            email,
            password,
            name,
            role: 'user'
        });
        
        console.log(`New user registered: ${user.email}`);
        
        res.redirect('/auth/login?message=Реєстрація успішна. Увійдіть до системи');
        
    } catch (error) {
        console.error('Registration error:', error.message);
        res.redirect(`/auth/register?error=${encodeURIComponent(error.message)}`);
    }
});

// GET /auth/logout - вихід з системи
authRouter.get('/logout', (req, res) => {
    res.clearCookie('authToken');
    console.log('User logged out');
    res.redirect('/auth/login?message=Ви успішно вийшли з системи');
});

// GET /auth/profile - API endpoint для отримання профілю (JSON)
authRouter.get('/profile', async (req, res) => {
    try {
        const token = req.cookies.authToken;
        
        if (!token) {
            return res.status(401).json({ error: 'Token not provided' });
        }
        
        const { verifyToken } = await import('../middleware/jwt.mjs');
        const decoded = verifyToken(token);
        
        if (!decoded) {
            return res.status(401).json({ error: 'Invalid token' });
        }
        
        res.json({
            user: {
                id: decoded.id,
                email: decoded.email,
                name: decoded.name,
                role: decoded.role
            }
        });
        
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

export {authRouter};