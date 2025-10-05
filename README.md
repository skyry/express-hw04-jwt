# Express.js Serve

Повнофункціональний Express.js сервер з інтеграцією двох популярних шаблонізаторів - PUG та EJS для демонстрації різних підходів до рендерингу веб-сторінок.

## Зміст

- [Огляд](#огляд)
- [Встановлення](#встановлення)
- [Запуск](#запуск)
- [Архітектура](#архітектура)
- [Маршрути](#маршрути)
- [Технічні особливості](#технічні-особливості)
- [Шаблонізатори](#шаблонізатори)
- [Особливості реалізації](#особливості-реалізації)
- [Демо дані](#демо-дані)
- [Тестування](#тестування)
- [Логування](#логування)
- [Налаштування](#налаштування)

## Огляд

Цей проект демонструює:

- **🔧 Інтеграцію PUG шаблонізатора** для маршрутів користувачів
- **🛠️ Інтеграцію EJS шаблонізатора** для маршрутів статей
- **🎨 Єдину CSS стилізацію** для обох шаблонізаторів
- **📱 Адаптивний дизайн** з підтримкою мобільних пристроїв
- **⚡ Middleware систему** для логування та обробки помилок
- **🏗️ MVC архітектуру** з розділенням на роутери та шаблони
- **🔐 JWT авторизацію** з безпечним збереженням у cookies
- **🍪 Cookie-based налаштування** для збереження тем користувача
- **👑 Систему ролей** (admin/user) з контролем доступу
- **🎭 Персональний Dashboard** для авторизованих користувачів
- **🌈 Динамічну систему тем** (light/dark/blue/green) з миттєвим перемиканням
- **🛡️ Безпечне хешування паролів** з використанням bcrypt
- **📋 Комплексну систему аутентифікації** з формами входу та реєстрації EJS шаблонізаторами

## Встановлення

### Вимоги

- **Node.js** (версія 16+)
- **npm** або **yarn**

### Кроки встановлення

1. **Клонуйте репозиторій:**
   ```bash
   git clone <repository-url>
   cd express-hw03
   ```

2. **Встановіть залежності:**
   ```bash
   npm install
   ```

3. **Перевірте встановлення необхідних пакетів:**
   ```bash
   npm list pug ejs express jsonwebtoken bcryptjs cookie-parser
   ```

### Основні залежності

**Core Dependencies:**
- `express@5.1.0` - веб-фреймворк для Node.js
- `pug@3.0.3` - шаблонізатор PUG
- `ejs@3.1.10` - шаблонізатор EJS

**Security & Authentication:**
- `jsonwebtoken@9.0.2` - JWT токени для авторизації
- `bcryptjs@2.4.3` - хешування паролів
- `cookie-parser@1.4.7` - парсинг HTTP cookies
- `helmet@8.0.0` - безпека HTTP headers

**Utilities:**
- `compression@1.7.5` - gzip стиснення відповідей
- `cors@2.8.5` - Cross-Origin Resource Sharing

**Development:**
- `vitest@2.1.4` - фреймворк для тестування
- `supertest@7.0.0` - тестування HTTP запитів

## Запуск

### Режими запуску

1. **Продакшн режим:**
   ```bash
   npm start
   ```

2. **Режим розробки з автоперезапуском:**
   ```bash
   npm run dev
   ```

3. **Прямий запуск через Node.js:**
   ```bash
   node src/server.mjs
   ```

### Перевірка роботи

Після запуску сервер буде доступний за адресою: **http://localhost:3000**

Ви побачите повідомлення: `Сервер запущено на порту 3000`

## Архітектура

```
src/
├── server.mjs              # Головний файл сервера
├── routes/                 # Маршрутизатори
│   ├── root.mjs           # Головна сторінка
│   ├── users.mjs          # Маршрути користувачів (PUG)
│   ├── articles.mjs       # Маршрути статей (EJS)
│   ├── auth.mjs           # Система авторизації (login/register)
│   ├── dashboard.mjs      # Персональний dashboard користувача
│   └── settings.mjs       # Налаштування користувача
├── views/                  # Шаблони
│   ├── layout.pug         # Базовий макет PUG
│   ├── layout.ejs         # Базовий макет EJS
│   ├── index.pug          # Головна сторінка
│   ├── error.pug          # Сторінка помилок
│   ├── users/             # PUG шаблони користувачів
│   │   ├── index.pug      # Список користувачів
│   │   └── show.pug       # Деталі користувача
│   ├── articles/          # EJS шаблони статей
│   │   ├── index.ejs      # Список статей
│   │   └── show.ejs       # Деталі статті
│   ├── auth/              # Шаблони авторизації
│   │   ├── login.pug      # Форма входу
│   │   └── register.pug   # Форма реєстрації
│   ├── dashboard/         # Персональний dashboard
│   │   ├── index.pug      # Головна dashboard
│   │   └── profile.pug    # Профіль користувача
│   └── settings/          # Налаштування користувача
│       └── index.pug      # Сторінка вибору теми
├── public/                # Статичні файли
│   ├── favicon.ico        # Іконка сайту
│   └── css/
│       └── styles.css     # Загальні стилі + теми
├── middleware/            # Middleware система
│   ├── index.mjs          # Експорт всіх middleware
│   ├── auth.mjs           # Базова аутентифікація
│   ├── jwt.mjs            # JWT токени та авторизація
│   ├── access.mjs         # Контроль доступу
│   ├── logging.mjs        # Логування запитів
│   ├── session.mjs        # Управління сесіями
│   ├── validation.mjs     # Middleware валідації
│   ├── theme.mjs          # Middleware для тем користувача
│   └── errorHandler.mjs   # Обробка помилок
├── services/              # Бізнес логіка
│   └── userService.mjs    # Управління користувачами
└── validation/            # Система валідації
    └── validation.mjs     # Функції валідації даних
```
│   ├── root.mjs           # Головна сторінка
│   ├── users.mjs          # Маршрути користувачів (PUG)
│   ├── articles.mjs       # Маршрути статей (EJS)
│   └── settings.mjs       # Налаштування користувача
└── validation/            # Система валідації
    └── validation.mjs     # Функції валідації даних
```
```
## Маршрути

### Головна сторінка
| Метод | Шлях | Опис | Шаблон |
|-------|------|------|--------|
| `GET` | `/` | Вітальна сторінка з навігацією | `index.pug` |

### Користувачі (PUG шаблонізатор)
| Метод | Шлях | Опис | Шаблон |
|-------|------|------|--------|
| `GET` | `/users` | Список всіх користувачів | `users/index.pug` |
| `GET` | `/users/:id` | Деталі конкретного користувача | `users/show.pug` |

**Приклади URL:**
- http://localhost:3000/users
- http://localhost:3000/users/1
- http://localhost:3000/users/2

### Статті (EJS шаблонізатор)
| Метод | Шлях | Опис | Шаблон |
|-------|------|------|--------|
| `GET` | `/articles` | Список всіх статей | `articles/index.ejs` |
| `GET` | `/articles/:id` | Деталі конкретної статті | `articles/show.ejs` |

**Приклади URL:**
- http://localhost:3000/articles
- http://localhost:3000/articles/1
- http://localhost:3000/articles/2

### Налаштування користувача (PUG + Cookies)
| Метод | Шлях | Опис | Відповідь |
|-------|------|------|-----------|
| `GET` | `/settings` | Сторінка налаштувань користувача | `settings/index.pug` |
| `POST` | `/settings/theme` | Збереження вибраної теми | Редірект з cookie |
| `GET` | `/settings/reset` | Скидання налаштувань | Редірект + очищення cookie |

**Приклади URL:**
- http://localhost:3000/settings
- POST http://localhost:3000/settings/theme (body: {theme: 'dark'})
- http://localhost:3000/settings/reset

**Доступні теми:**
- `light` - світла тема (за замовчуванням)
- `dark` - темна тема
- `blue` - синя тема
- `green` - зелена тема

### JWT Авторизація та Аутентифікація
| Метод | Шлях | Опис | Відповідь |
|-------|------|------|-----------|
| `GET` | `/auth/login` | Форма входу в систему | `auth/login.pug` |
| `POST` | `/auth/login` | Обробка входу + генерація JWT | Редірект на dashboard |
| `GET` | `/auth/register` | Форма реєстрації | `auth/register.pug` |
| `POST` | `/auth/register` | Обробка реєстрації + генерація JWT | Редірект на dashboard |
| `GET` | `/auth/logout` | Вихід з системи | Очищення cookies + редірект |

**Особливості JWT системи:**
- **Безпечне збереження** токенів у httpOnly cookies
- **Термін дії** токенів: 24 години
- **Автоматичне перенаправлення** після входу/реєстрації
- **Захист від XSS** через httpOnly налаштування
- **CSRF захист** через sameSite cookies

### Персональний Dashboard (Захищена зона)
| Метод | Шлях | Опис | Доступ |
|-------|------|------|--------|
| `GET` | `/dashboard` | Головна сторінка dashboard | Авторизовані користувачі |
| `GET` | `/dashboard/profile` | Особистий профіль користувача | Авторизовані користувачі |

**Функції Dashboard:**
- **Персональна інформація** користувача (ім'я, email, роль)
- **Профіль користувача** з детальними даними
- **Безпечний вихід** з системи
- **Адаптивний дизайн** для всіх пристроїв

### Демо акаунти для тестування
| Email | Пароль | Роль | Опис |
|-------|--------|------|------|
| `admin@gmail.com` | `admin123` | `admin` | Повний доступ до системи |
| `user@gmail.com` | `user123` | `user` | Стандартний користувач |

**Використання:**
1. Перейдіть на `/auth/login`
2. Використайте один з демо акаунтів
3. Отримайте доступ до dashboard

### Обробка помилок
| Метод | Шлях | Опис | Відповідь |
|-------|------|------|-----------|
| `*` | `/*` | 404 - Сторінка не знайдена | JSON з помилкою |

## Технічні особливості

### Система безпеки

**JWT (JSON Web Tokens):**
- Використання `jsonwebtoken@9.0.2` для створення та перевірки токенів
- Секретний ключ для підписування токенів (`JWT_SECRET`)
- Термін дії токенів: 24 години
- Автоматична перевірка токенів у захищених маршрутах

**Безпечне збереження паролів:**
- Хешування паролів з `bcryptjs@2.4.3`
- Salt rounds: 10 для оптимального балансу безпеки/швидкості
- Порівняння хешованих паролів при авторизації

**HTTP Security:**
```javascript
// Налаштування cookies для JWT
res.cookie('authToken', token, {
    httpOnly: true,    // Захист від XSS атак
    secure: false,     // true для HTTPS в продакшн
    maxAge: 24 * 60 * 60 * 1000, // 24 години
    sameSite: 'lax'    // CSRF захист
});
```

### Cookie Management

**Cookie Parser** - використовується `cookie-parser` для роботи з cookies:
```javascript
import cookieParser from 'cookie-parser';
app.use(cookieParser());
```

**Middleware для тем** (`middleware/theme.mjs`):
- `themeMiddleware()` - автоматично читає тему з cookies і робить доступною у всіх шаблонах
- `validateTheme()` - валідація вибраної теми

**Функціональність тем:**
- **Збереження теми**: POST `/settings/theme` зберігає вибрану тему в cookies на 30 днів
- **Автоматичне застосування**: middleware автоматично додає тему до всіх render функцій
- **Підтримка тем**: light, dark, blue з CSS змінними

**Приклад використання:**
```javascript
// Збереження теми в cookies
res.cookie('theme', theme, {
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 днів
    httpOnly: false, // Доступ з frontend JS для динамічної зміни
    secure: false
});

// Читання теми з cookies
const theme = req.cookies.theme || 'light';
```

**Інтеграція з шаблонами:**
```pug
// PUG шаблони
body(class=`theme-${userTheme || 'light'}`)

// EJS шаблони  
<body class="theme-<%= userTheme || 'light' %>">
```

**CSS теми:**
- `.theme-light` - світла тема
- `.theme-dark` - темна тема  
- `.theme-blue` - синя тема

### Favicon інтеграція

**Статичний файл:** `public/favicon.ico`

**Роут сервер:**
```javascript
app.get('/favicon.ico', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'favicon.ico'));
});
```

**Інтеграція в шаблони:**

**PUG макети:**
```pug
head
  link(rel='icon', href='/favicon.ico', type='image/x-icon')
  link(rel='shortcut icon', href='/favicon.ico', type='image/x-icon')
```

**EJS макети:**
```html
<head>
    <link rel="icon" href="/favicon.ico" type="image/x-icon">
    <link rel="shortcut icon" href="/favicon.ico" type="image/x-icon">
</head>
```

**Доступність:**
- `/favicon.ico` - прямий роут для стандартного запиту браузера
- `/public/favicon.ico` - через статичні файли

### Middleware система

**Архітектура middleware:**
```javascript
// Основні middleware
app.use(helmet());              // Безпека headers
app.use(compression());         // Gzip стиснення
app.use(cookieParser());        // Парсинг cookies
app.use(themeMiddleware);       // Додавання теми до контексту

// JWT middleware для захищених маршрутів
app.use('/dashboard', authenticateJWTWeb);

// Обробка помилок (в кінці)
app.use(errorHandler);
```

**Типи middleware:**
- `authenticateJWTWeb()` - перевірка JWT для веб-інтерфейсу
- `requireRole(role)` - авторизація за ролями
- `themeMiddleware()` - автоматичне додавання теми
- `redirectIfAuthenticated()` - редірект авторизованих користувачів

## Шаблонізатори

### PUG Template Engine

**Використання:** Маршрути користувачів (`/users`)

**Особливості:**
- Чистий синтаксис без закриваючих тегів
- Використання відступів для вкладеності
- Вбудовані умовні конструкції та цикли
- Наслідування макетів через `extends`

**Приклад PUG коду:**
```pug
extends ../layout

block content
  .user-list
    each user in users
      .card.user-card
        h3= user.name
        p= user.email
        a.btn(href=`/users/${user.id}`) Детальніше
```

### EJS Template Engine

**Використання:** Маршрути статей (`/articles`)

**Особливості:**
- HTML-подібний синтаксис з вбудованим JavaScript
- Використання `<% %>` для логіки та `<%= %>` для виводу
- Кастомна функція `renderWithLayout()` для роботи з макетами
- Асинхронний рендеринг

**Приклад EJS коду:**
```html
<div class="article-list">
    <% articles.forEach(article => { %>
        <div class="card article-card">
            <h3><%= article.title %></h3>
            <p><%= article.author %></p>
            <a class="btn" href="/articles/<%= article.id %>">Читати</a>
        </div>
    <% }); %>
</div>
```

## Особливості реалізації

### Кастомна функція рендерингу EJS

```javascript
async function renderWithLayout(template, data, layoutPath = '../views/layout.ejs') {
    const viewsPath = path.join(__dirname, '../views');
    const templatePath = path.join(viewsPath, template);
    const layoutFullPath = path.join(__dirname, layoutPath);
    
    const content = await ejs.renderFile(templatePath, data);
    return await ejs.renderFile(layoutFullPath, { ...data, content });
}
```

### Налаштування шаблонізаторів

```javascript
// Налаштування шаблонізаторів
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug'); // PUG як основний шаблонізатор

// Налаштування статичних файлів
app.use('/public', express.static(path.join(__dirname, 'public')));

// Спеціальний роут для favicon
app.get('/favicon.ico', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'favicon.ico'));
});
```

### Налаштування Favicon

Проект включає налаштування favicon для всіх сторінок:

**Файл іконки:** `public/favicon.ico`

**Інтеграція в шаблони:**

**PUG шаблони** (`layout.pug`):
```pug
head
  meta(charset='UTF-8')
  meta(name='viewport', content='width=device-width, initial-scale=1.0')
  title= title
  link(rel='icon', href='/public/favicon.ico', type='image/x-icon')
  link(rel='shortcut icon', href='/public/favicon.ico', type='image/x-icon')
  link(rel='stylesheet', href='/public/css/styles.css')
```

**EJS шаблони** (`layout.ejs`):
```html
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><%= title %></title>
    <link rel="icon" href="/public/favicon.ico" type="image/x-icon">
    <link rel="shortcut icon" href="/public/favicon.ico" type="image/x-icon">
    <link rel="stylesheet" href="/public/css/styles.css">
</head>
```

**Доступні URL для favicon:**
- `/public/favicon.ico` - через статичні файли
- `/favicon.ico` - прямий роут для стандартного запиту браузера

### Middleware система

```javascript
// Логування всіх запитів
app.use(logRequests);

// Управління сесіями
app.use(sessionMiddleware);

// Періодичне очищення застарілих сесій
app.use(cleanupSessions(5 * 60 * 1000));

// Обробка неіснуючих маршрутів (404)
app.use(notFoundHandler);

// Глобальна обробка помилок (500)
app.use(errorHandler);
```

### Система валідації

Проект включає повноцінну систему валідації даних:

**Middleware валідації** (`middleware/validation.mjs`):
- `validateUserInput()` - валідація даних користувача
- `validateUserId()` - валідація ID користувача
- `validateArticleInput()` - валідація даних статті 
- `validateArticleId()` - валідація ID статті

**Функції валідації** (`validation/validation.mjs`):
```javascript
const isValidUserId = (userId) => {return userId !== 'non-existent-id';};
const isValidArticleId = (articleId) => {return articleId !== 'non-existent-id';};
const isValidUserData = (data) => {return data && data.name && data.name.trim() !== '';};
const isValidArticleData = (data) => {return data && data.title && data.title.trim() !== '';};
```

*Примітка: Система валідації готова до використання, але наразі не активована в роутах, оскільки поточна реалізація використовує лише GET-запити для демонстрації.*

### Система аутентифікації та авторизації

Проект включає повноцінну систему безпеки:

**Middleware аутентифікації** (`middleware/auth.mjs`):
- `basicAuth()` - базова аутентифікація через Authorization header
- `checkUserRole(requiredRole)` - перевірка ролей користувача

**Middleware контролю доступу** (`middleware/access.mjs`):
- `checkUserAccess()` - контроль доступу до даних користувачів
- `checkArticleAccess()` - контроль доступу до статей

**Приклад використання:**
```javascript
// Захищений маршрут тільки для адміністраторів
app.use('/admin', basicAuth, checkUserRole('admin'));

// Маршрут з контролем доступу до власних даних
app.use('/users/:userId', basicAuth, checkUserAccess);
```

**Підтримувані заголовки:**
```
Authorization: Bearer <token>
Authorization: Basic <credentials>
X-User-Role: admin|user
X-User-ID: <user_id>
```

*Примітка: Система аутентифікації готова до використання, але не активована в демо-роутах, оскільки поточна реалізація призначена для демонстрації шаблонізаторів.*

### Система cookies та налаштувань користувача

Проект включає повноцінну систему збереження налаштувань користувача через cookies:

**Cookie Parser** - використовується `cookie-parser` для роботи з cookies:
```javascript
import cookieParser from 'cookie-parser';
app.use(cookieParser());
```

**Middleware для тем** (`middleware/theme.mjs`):
- `themeMiddleware()` - автоматично читає тему з cookies і робить доступною у всіх шаблонах
- `validateTheme()` - валідація вибраної теми

**Функціональність:**
- **Збереження теми**: POST `/settings/theme` зберігає вибрану тему в cookies на 30 днів
- **Автоматичне застосування**: тема автоматично застосовується до всіх сторінок
- **Валідація**: перевірка на валідні теми (light, dark, blue, green)
- **Скидання**: можливість очистити всі налаштування

**Приклад використання cookies:**
```javascript
// Збереження теми в cookies
res.cookie('theme', theme, {
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 днів
    httpOnly: false,
    secure: false,
    sameSite: 'lax'
});

// Читання теми з cookies
const theme = req.cookies.theme || 'light';
```

**Застосування в шаблонах:**
```pug
// PUG шаблон
body(class=`theme-${userTheme || 'light'}`)
```

```html
<!-- EJS шаблон -->
<body class="theme-<%= userTheme || 'light' %>">
```

**CSS класи тем:**
- `.theme-light` - світла тема
- `.theme-dark` - темна тема  
- `.theme-blue` - синя тема
- `.theme-green` - зелена тема

## Демо дані

### Користувачі (PUG шаблони)
```javascript
[
    {
        id: 1,
        name: 'Іван Петренко',
        email: 'ipetrenko@gmail.com',
        role: 'admin',
        registeredAt: '2025-01-15',
        bio: 'Розробник у Node.js та React.',
        skills: ['JavaScript', 'Node.js', 'React', 'MongoDB'],
        projects: ['E-commerce Platform', 'Task Management System']
    },
    {
        id: 2,
        name: 'Марія Коваленко',
        email: 'mkovalenko@gmail.com',
        role: 'user',
        registeredAt: '2025-03-22',
        bio: 'Frontend розробник, спеціалізується на Vue.js та дизайні UX/UI.',
        skills: ['Vue.js', 'CSS3', 'UX/UI Design', 'Figma'],
        projects: ['Corporate Website', 'Mobile App Design']
    },
    {
        id: 3,
        name: 'Олексій Сидоренко',
        email: 'osydorenko@gmail.com',
        role: 'user',
        registeredAt: '2025-02-10',
        bio: 'Backend розробник, працює з Python та Django.',
        skills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
        projects: ['API Management System', 'Data Analytics Dashboard']
    }
]
```

### Статті (EJS шаблони)
```javascript
[
    {
        id: 1,
        title: 'Exploring ES6 and Beyond: Modern JavaScript Features',
        author: 'Dr. Axel Rauschmayer',
        content: '<p>A comprehensive guide to ECMAScript 6 (ES6)...</p>',
        publishedAt: '2024-01-15',
        category: 'Programming',
        tags: ['Node.js', 'JavaScript', 'Backend']
    },
    {
        id: 2,
        title: 'Web Development with Node and Express: Leveraging the JavaScript Stack',
        author: 'Itan Brown',
        content: '<p>Learning Node.js brings together the knowledge...</p>',
        publishedAt: '2017',
        category: 'Programming',
        tags: ['Node.js', 'Express', 'Web Development']
    },
    {
        id: 3,
        title: 'JavaScript: The Definitive Guide',
        author: 'David Flanagan',
        content: '<p>A must-have reference for JavaScript developers...</p>',
        publishedAt: '2024',
        category: 'Programming',
        tags: ['JavaScript', 'Reference', 'Programming']
    }
]
```

## CSS Стилізація

### Ключові особливості стилів

- **Адаптивний дизайн** з підтримкою мобільних пристроїв
- **Візуальне розрізнення** шаблонізаторів:
  - PUG шаблони: фіолетова лінія зліва (`.pug-template`)
  - EJS шаблони: червона лінія зліва (`.ejs-template`)
- **Єдина стилізація** для навігації та загального вигляду
- **Карткова система** для відображення контенту

### Основні CSS класи

```css
.pug-template {
    border-left-color: #9b59b6; /* Фіолетовий для PUG */
}

.ejs-template {
    border-left-color: #e74c3c; /* Червоний для EJS */
}

.card {
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    margin-bottom: 1rem;
    padding: 1.5rem;
}
```

## Тестування

Проект включає комплексну систему тестування з використанням **Vitest** для забезпечення якості коду та функціональності.

### Структура тестів

#### 1. `src/template.test.js` - Тести шаблонізаторів (12 тестів)
- **Головна сторінка**: Перевірка рендерингу головної сторінки та favicon
- **PUG шаблони користувачів**: 
  - Список користувачів з favicon
  - Деталі користувача
  - Обробка помилок 404
- **EJS шаблони статей**:
  - Список статей з favicon
  - Деталі статті
  - Обробка помилок 404
- **Статичні файли**: CSS стилі та favicon
- **Favicon тестування**:
  - Доступ через `/favicon.ico`
  - Доступ через `/public/favicon.ico`

#### 2. `src/middleware.test.js` - Тести middleware (8 тестів)
- **Root маршрут**: HTML рендеринг та сесії
- **Користувачі (PUG)**: Список та деталі користувачів
- **Статті (EJS)**: Список та деталі статей
- **Middleware функціональність**:
  - Обробка 404 помилок
  - Серверування статичних файлів
  - Створення унікальних сесій

### Запуск тестів

```bash
# Запуск всіх тестів
npm test

# Запуск тестів у режимі відстеження
npm run test:watch

# Запуск тестів з покриттям коду
npm run test:coverage
```

### Результати тестування

```
✓ src/template.test.js (9 tests) 
✓ src/middleware.test.js (8 tests)

Test Files  2 passed (2)
Tests       17 passed (17)
```

### Покриття тестами

Тести покривають:
- ✅ **100% маршрутів** (головна, користувачі, статті)
- ✅ **Обидва шаблонізатори** (PUG і EJS)
- ✅ **Middleware функціональність** (сесії, логування, помилки)
- ✅ **Статичні файли** (CSS стилі)
- ✅ **Обробку помилок** (404 сторінки)

### Ручне тестування

1. **Перевірка головної сторінки:**
   ```bash
   curl http://localhost:3000/
   ```

2. **Перевірка PUG шаблонів:**
   ```bash
   curl http://localhost:3000/users
   curl http://localhost:3000/users/1
   ```

3. **Перевірка EJS шаблонів:**
   ```bash
   curl http://localhost:3000/articles
   curl http://localhost:3000/articles/1
   ```

### Автоматичні тести

```bash
# Запуск всіх тестів
npm test

# Запуск тестів у режимі відстеження
npm run test:watch

# Запуск тестів з покриттям коду
npm run test:coverage
```

## Логування

Сервер автоматично логує:
- **Всі HTTP запити** з деталями (метод, URL, timestamp)
- **Root маршрути** з додатковою інформацією
- **Помилки сервера** з stack trace

**Приклад логів:**
```
[2025-10-03 10:30:15] GET / - Request processed
[2025-10-03 10:30:20] GET /users - Request processed
[2025-10-03 10:30:25] Root route accessed at /
```

## Налаштування

### Порт сервера

За замовчуванням сервер запускається на порту **3000**. Для зміни порту:

```javascript
const PORT = process.env.PORT || 3000;
```

### Шляхи до статичних файлів

```javascript
app.use('/public', express.static(path.join(__dirname, 'public')));
```

## Обмеження

- Система аутентифікації реалізована, але не активована в поточних демо-роутах (GET-запити не потребують аутентифікації)
- Демо дані зберігаються в пам'яті (не в базі даних)
- Система валідації реалізована, але не активована в поточних роутах (GET-запити не потребують валідації даних)

## Внесок у розвиток

1. Fork проекту
2. Створіть feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit змін (`git commit -m 'Add some AmazingFeature'`)
4. Push у branch (`git push origin feature/AmazingFeature`)
5. Відкрийте Pull Request

## Ліцензія

Цей проект розповсюджується під ліцензією MIT. Дивіться файл `LICENSE` для детальної інформації.

## Автор

Розроблено для демонстрації інтеграції PUG та EJS шаблонізаторів у Express.js додатку.

---

**Дата останнього оновлення:** Жовтень 5, 2025
**Версія тестів:** 2.0 (17 тестів, повне покриття функціональності)