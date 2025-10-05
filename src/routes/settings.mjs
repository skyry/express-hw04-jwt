import {Router} from 'express';

const settingsRouter = Router();

// Доступні теми
const themes = ['light', 'dark', 'blue', 'green'];

// GET /settings - відображення сторінки налаштувань
settingsRouter.get('/', (req, res) => {
    const currentTheme = req.cookies.theme || 'light';
    
    res.render('settings/index', {
        title: 'Налаштування',
        currentTheme: currentTheme,
        themes: themes,
        message: req.query.message || null,
        user: req.user || null
    });
});

// POST /settings/theme - збереження вибраної теми
settingsRouter.post('/theme', (req, res) => {
    const { theme } = req.body;
    
    // Валідація теми
    if (!theme || !themes.includes(theme)) {
        return res.redirect('/settings?message=Невалідна тема');
    }
    
    // Збереження теми в cookies на 30 днів
    res.cookie('theme', theme, {
        maxAge: 30 * 24 * 60 * 60 * 1000,
        httpOnly: false,
        secure: false, 
        sameSite: 'lax'
    });
    
    console.log(`Theme changed to: ${theme} for user`);
    
    res.redirect('/settings?message=Тему успішно збережено');
});

// GET /settings/reset - скидання налаштувань
settingsRouter.get('/reset', (req, res) => {
    res.clearCookie('theme');
    console.log('Theme reset to default');
    res.redirect('/settings?message=Налаштування скинуто');
});

export { settingsRouter };