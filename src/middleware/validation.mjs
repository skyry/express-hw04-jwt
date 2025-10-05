import { isValidUserData, isValidArticleData, isValidUserId, isValidArticleId } from '../validation/validation.mjs';

//Мідлвар для валідації даних користувача
export function validateUserInput(req, res, next) {
    const { method } = req;
    
    //Валідація для POST та PUT запитів
    if (method === 'POST' || method === 'PUT') {
        if (!req.body) {return res.status(400).send('Request body is required.');}
        
        if (!isValidUserData(req.body)) {return res.status(400).send('Missing required fields: name is required and cannot be empty.');}
        
        console.log(`User data validation passed for ${method} request`);
    }
    
    next();
}

//Мідлвар для валідації ID користувача в параметрах
export function validateUserId(req, res, next) {
    const { userId } = req.params;
    
    if (userId && !isValidUserId(userId)) {return res.status(404).send('User not found.');}
    
    if (userId) {console.log(`User ID validation passed: ${userId}`);}
    
    next();
}

//Мідлвар для валідації даних статті
export function validateArticleInput(req, res, next) {
    const { method } = req;
    
    // Валідація для POST та PUT запитів
    if (method === 'POST' || method === 'PUT') {
        if (!req.body) {return res.status(400).send('Request body is required.');}
        
        if (!isValidArticleData(req.body)) {return res.status(400).send('Missing required fields: title is required and cannot be empty.');}

        console.log(`Article data validation passed for ${method} request`);
    }
    
    next();
}

//Мідлвар для валідації ID статті в параметрах
export function validateArticleId(req, res, next) {
    const { articleId } = req.params;
    
    if (articleId && !isValidArticleId(articleId)) {return res.status(404).send('Article not found.');}
    
    if (articleId) {console.log(`Article ID validation passed: ${articleId}`);}
    
    next();
}