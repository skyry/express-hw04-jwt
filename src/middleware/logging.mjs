// Мідлвар для логування запитів
// Записує інформацію про кожен запит до сервера

export function logRequests(req, res, next) {
    const timestamp = new Date().toISOString();
    const method = req.method;
    const url = req.url;
    const userAgent = req.get('User-Agent') || 'Unknown';
    
    console.log(`[${timestamp}] ${method} ${url} - User-Agent: ${userAgent}`);
    
    next();
}

// Розширений мідлвар логування для root маршруту

export function logRootRequests(req, res, next) {
    console.log(`Root route accessed: ${req.method} ${req.url} at ${new Date().toISOString()}`);
    next();
}