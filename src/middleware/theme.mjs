// Middleware для обробки тем користувача

export function themeMiddleware(req, res, next) {
    // Отримуємо тему з cookies або встановлюємо за замовчуванням
    const theme = req.cookies.theme || 'light';
    
    // Додаємо тему до res.locals, щоб вона була доступна у всіх шаблонах
    res.locals.userTheme = theme;
    
    // Додаємо тему до req для доступу в роутах
    req.userTheme = theme;
    
    console.log(`Current user theme: ${theme}`);
    
    next();
}

// Middleware для валідації теми
export function validateTheme(req, res, next) {
    const validThemes = ['light', 'dark', 'blue', 'green'];
    const theme = req.body.theme || req.query.theme;
    
    if (theme && !validThemes.includes(theme)) {
        return res.status(400).json({
            error: 'Invalid theme',
            validThemes: validThemes
        });
    }
    
    next();
}