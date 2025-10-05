//Мідлвар для базової аутентифікації
//Перевіряє наявність заголовка авторизації
export function basicAuth(req, res, next) {
    const authHeader = req.headers['authorization'];
    
    if (!authHeader) {return res.status(401).send('Access denied. No credentials sent.');}
    
    // Базова перевірка формату Authorization header
    if (!authHeader.startsWith('Bearer ') && !authHeader.startsWith('Basic ')) {
        return res.status(401).send('Invalid authorization format. Use Bearer or Basic.');
    }
    
    console.log(`Authentication successful for ${req.method} ${req.url}`);
    next();
}

// Мідлвар для перевірки ролей користувача
// Симулює перевірку прав доступу
export function checkUserRole(requiredRole = 'user') {
    return (req, res, next) => {
        const authHeader = req.headers['authorization'];
        
        if (!authHeader) {return res.status(401).send('Access denied. Authentication required.');}
        
        // Симуляція витягнення ролі з токена
        // В реальному додатку тут би була перевірка JWT токена
        const mockRole = req.headers['x-user-role'] || 'user';
        const userId = req.headers['x-user-id']; // Отримуємо ID користувача
        
        if (requiredRole === 'admin' && mockRole !== 'admin') {return res.status(403).send('Access denied. Admin privileges required.');}
        
        // Встановлюємо дані користувача в request об'єкт
        req.userRole = mockRole;
        req.currentUserId = userId;
        
        console.log(`User role checked: ${mockRole}, ID: ${userId} for ${req.url}`);
        next();
    };
}