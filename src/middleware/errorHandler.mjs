// Мідлвар для обробки помилок
export function errorHandler(err, req, res, next) {
    // Логування помилки
    console.error(`Error occurred: ${err.message}`);
    console.error(`Stack trace: ${err.stack}`);
    
    // Різні типи помилок
    if (err.name === 'ValidationError') {return res.status(400).send('Validation Error: Invalid input data.');}
    
    if (err.name === 'UnauthorizedError') {return res.status(401).send('Unauthorized: Invalid authentication.');}
    
    if (err.name === 'ForbiddenError') {return res.status(403).send('Forbidden: Access denied.');}
    
    res.status(500).send('Internal Server Error');
}

// Мідлвар для обробки неіснуючих маршрутів
export function notFoundHandler(req, res) {
    console.log(`Route not found: ${req.method} ${req.url}`);
    res.status(404).send('Not Found');
}

// Асинхронний обробник помилок

export function asyncErrorHandler(fn) {return (req, res, next) => {Promise.resolve(fn(req, res, next)).catch(next);};}