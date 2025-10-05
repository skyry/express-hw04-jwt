import jwt from 'jsonwebtoken';

// Секретний ключ для JWT
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-jwt-key';
const JWT_EXPIRES_IN = '24h';

// Функція для генерації JWT токена
export function generateToken(payload) {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

// Функція для верифікації JWT токена
export function verifyToken(token) {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (error) {return null;}
}

// Middleware для перевірки JWT токена
export function authenticateJWT(req, res, next) {
    // Отримуємо токен з cookies або з заголовка Authorization
    const token = req.cookies.authToken || 
                  (req.headers.authorization && req.headers.authorization.split(' ')[1]);
    
    if (!token) {
        return res.status(401).json({ 
            error: 'Access denied. No token provided.',
            redirectUrl: '/auth/login'
        });
    }
    
    const decoded = verifyToken(token);
    if (!decoded) {
        // Очищуємо невалідний токен з cookies
        res.clearCookie('authToken');
        return res.status(401).json({ 
            error: 'Invalid token.',
            redirectUrl: '/auth/login'
        });
    }
    
    // Додаємо дані користувача до req
    req.user = decoded;
    console.log(`Authenticated user: ${decoded.email} (ID: ${decoded.id})`);
    
    next();
}

// Middleware для перевірки JWT токена в web-сторінках (редірект замість JSON)
export function authenticateJWTWeb(req, res, next) {
    const token = req.cookies.authToken;
    
    if (!token) {
        return res.redirect('/auth/login?message=Необхідна авторизація');
    }
    
    const decoded = verifyToken(token);
    if (!decoded) {
        res.clearCookie('authToken');
        return res.redirect('/auth/login?message=Сесія закінчилася');
    }
    
    req.user = decoded;
    res.locals.user = decoded; // Робимо доступним у шаблонах
    
    next();
}

// Middleware для перевірки ролей
export function requireRole(role) {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ error: 'Authentication required' });
        }
        
        if (req.user.role !== role) {
            return res.status(403).json({ 
                error: `Access denied. ${role} role required.`,
                userRole: req.user.role 
            });
        }
        
        next();
    };
}

// Middleware для перевірки, що користувач не авторизований (для сторінок login/register)
export function redirectIfAuthenticated(req, res, next) {
    const token = req.cookies.authToken;
    
    if (token && verifyToken(token)) {
        return res.redirect('/dashboard?message=Ви вже авторизовані');
    }
    
    next();
}

// Middleware для опціональної перевірки користувача (не блокує доступ)
export function optionalAuth(req, res, next) {
    const token = req.cookies.authToken;
    
    if (token) {
        const decoded = verifyToken(token);
        if (decoded) {
            req.user = decoded;
            res.locals.user = decoded;
        }
    }
    
    next();
}

export {JWT_SECRET, JWT_EXPIRES_IN};