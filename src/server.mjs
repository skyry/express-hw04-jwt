// Реалізація EXPRESS сервера відповідно до завдання, описаного у файлі ASSIGNMENT.md

// Імпортуємо необхідні модулі
import express from 'express';
import cookieParser from 'cookie-parser';
import path from 'path';
import {fileURLToPath} from 'url';
import {userRouter} from './routes/users.mjs';
import {articleRouter} from './routes/articles.mjs';
import {rootRouter} from './routes/root.mjs';
import {settingsRouter} from './routes/settings.mjs';
import {authRouter} from './routes/auth.mjs';
import {dashboardRouter} from './routes/dashboard.mjs';
import { 
    logRequests, 
    sessionMiddleware, 
    cleanupSessions, 
    errorHandler, 
    notFoundHandler,
    themeMiddleware,
    optionalAuth 
} from './middleware/index.mjs';

// Створюємо EXPRESS сервер
const PORT = 3000;
const app = express();

// Отримуємо шлях до поточної директорії
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Налаштування шаблонізаторів
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug'); // PUG як основний шаблонізатор

// Налаштування статичних файлів
app.use('/public', express.static(path.join(__dirname, 'public')));

// Спеціальний роут для favicon
app.get('/favicon.ico', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'favicon.ico'));
});

//Логування всіх запитів
app.use(logRequests);

//Парсинг cookies
app.use(cookieParser());

//Управління сесіями
app.use(sessionMiddleware);

//Періодичне очищення застарілих сесій (кожні 5 хвилин)
app.use(cleanupSessions(5 * 60 * 1000));

//Парсинг JSON
app.use(express.json());

//Парсинг URL-encoded даних
app.use(express.urlencoded({ extended: true }));

//Middleware для обробки тем користувача
app.use(themeMiddleware);

//Middleware для опціональної перевірки користувача
app.use(optionalAuth);

//Підключення маршрутів з мідлварами
app.use('/', rootRouter);
app.use('/users', userRouter);
app.use('/articles', articleRouter);
app.use('/settings', settingsRouter);
app.use('/auth', authRouter);
app.use('/dashboard', dashboardRouter);

//Обробка неіснуючих маршрутів (404)
app.use(notFoundHandler);

//Глобальна обробка помилок (500)
app.use(errorHandler);

//Запуск сервера
const server = app.listen(PORT,() => {console.log(`Сервер запущено на порту ${PORT}`);});

//Експорт для тестів
export {server, app};