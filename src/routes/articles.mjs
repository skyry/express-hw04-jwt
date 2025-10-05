import {Router} from 'express';
import ejs from 'ejs';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const articleRouter = Router();

// Тестові дані статей
const mockArticles = [
    {
        id: 1,
        title: 'Exploring ES6 and Beyond: Modern JavaScript Features',
        author: 'Dr. Axel Rauschmayer',
        content: '<p>A comprehensive guide to ECMAScript 6 (ES6), covering all the new features introduced in the language. It explains concepts like arrow functions, promises, modules, and more in a clear and structured way.</p>',
        excerpt: 'Written by a renowned JavaScript expert, this book is ideal for developers transitioning from ES5 to ES6+.',
        publishedAt: '2024-01-15',
        category: 'Programming',
        tags: ['Node.js', 'JavaScript', 'Backend']
    },
    {
        id: 2,
        title: 'Web Development Книга Web Development with Node and Express: Leveraging the JavaScript Stack Node and Express',
        author: 'Itan Brown',
        content: '<p>You’ll start by installing and running Node.js, understanding the extensions it uses, and quickly writing your first app. Next, building on the basics, you’ll write more capable application servers and extend them with today’s most powerful Node.js tools and modules. Finally, you’ll discover today’s best practices for testing, running Node.js code on production servers, and writing command-line utilities.Throughout the book, author Marc Wandschneider teaches by walking the reader line-by-line through carefully crafted examples, demonstrating proven techniques for creating highly efficient applications and servers.</p>',
        excerpt: 'Learning Node.js brings together the knowledge and JavaScript code needed to build master the Node.js platform and build server-side applications with extraordinary speed and scalability.',
        publishedAt: '2017',
        category: 'Programming',
        tags: ['Express.js', 'Node.js', 'Web Framework']
    },
    {
        id: 3,
        title: 'JavaScript: The Definitive Guide',
        author: 'David Flanagan',
        content: '<p>A classic JavaScript book updated to include ES6+ features. It covers everything from the basics to advanced topics like modules, promises, and async programming.</p>',
        excerpt: 'A must-have reference for JavaScript developers at any level.',
        publishedAt: '2024',
        category: 'Programming',
        tags: ['JavaScript', 'ES6', 'Modern JS']
    }
];

// Функція для рендерингу EJS з layout
async function renderWithLayout(template, data, layoutPath = '../views/layout.ejs') {
    const viewsPath = path.join(__dirname, '../views');
    const templatePath = path.join(viewsPath, template);
    const layoutFullPath = path.join(__dirname, layoutPath);
    
    const content = await ejs.renderFile(templatePath, data);
    return await ejs.renderFile(layoutFullPath, { ...data, content });
}

// Маршрути для articles без аутентифікації
articleRouter.get('/', async (req, res) => {
    try {
        const html = await renderWithLayout('articles/index.ejs', {
            title: 'Список статей',
            articles: mockArticles,
            userTheme: res.locals.userTheme || req.userTheme || 'light',
            user: req.user || null
        });
        res.send(html);
    } catch (error) {
        console.error('Articles index render error:', error);
        console.error('Error details:', error.message);
        res.status(500).send(`Помилка рендерингу шаблону: ${error.message}`);
    }
});

// Маршрути для articles/:articleId без аутентифікації
articleRouter.get('/:articleId', async (req, res) => {
    const {articleId} = req.params;
    const article = mockArticles.find(a => a.id === parseInt(articleId));
    
    if (!article) {
        return res.status(404).send(`Стаття з ID ${articleId} не знайдена`);
    }
    
    try {
        const html = await renderWithLayout('articles/show.ejs', {
            title: `Стаття: ${article.title}`,
            article: article,
            userTheme: res.locals.userTheme || req.userTheme || 'light',
            user: req.user || null
        });
        res.send(html);
    } catch (error) {
        console.error('Article show render error:', error);
        console.error('Error details:', error.message);
        res.status(500).send(`Помилка рендерингу шаблону: ${error.message}`);
    }
});

export {articleRouter};