import {Router} from 'express';
import {logRootRequests} from '../middleware/index.mjs';

const rootRouter = Router();

// Застосування мідлвару логування для root маршруту
rootRouter.use(logRootRequests);

// Маршрут для root
rootRouter.get('/', (req, res) => {
    res.render('index', { 
        title: 'Express з PUG та EJS шаблонізаторами',
        pugUrl: '/users',
        ejsUrl: '/articles',
        user: req.user || null
    });
});

export {rootRouter};