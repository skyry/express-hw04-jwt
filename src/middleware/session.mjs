//Базовий мідлвар для управління сесіями

//Простий in-memory storage для сесій (демонстрація)
const sessions = new Map();

export function sessionMiddleware(req, res, next) {
    //Отримання session ID з куків або створення нового
    let sessionId = req.headers['x-session-id'];
    
    if (!sessionId) {
        //Генерація простого session ID
        sessionId = generateSessionId();
        
        //Створення нової сесії
        sessions.set(sessionId, {
            id: sessionId,
            createdAt: new Date(),
            lastAccessed: new Date(),
            data: {}
        });
        
        console.log(`New session created: ${sessionId}`);
    } else {
        //Оновлення часу останнього доступу до існуючої сесії
        const session = sessions.get(sessionId);
        if (session) {
            session.lastAccessed = new Date();
            console.log(`Existing session accessed: ${sessionId}`);
        } else {
            //Сесія не знайдена, створюємо нову
            sessions.set(sessionId, {
                id: sessionId,
                createdAt: new Date(),
                lastAccessed: new Date(),
                data: {}
            });
            console.log(`Session recreated: ${sessionId}`);
        }
    }
    
    //Додаємо сесію до об'єкта request
    req.session = sessions.get(sessionId);
    
    //Додаємо session ID до заголовків відповіді
    res.setHeader('X-Session-ID', sessionId);
    
    next();
}

//Генерація простого session ID
function generateSessionId() {
    return Math.random().toString(36).substring(2, 15) + 
           Math.random().toString(36).substring(2, 15);
}

//Мідлвар для очищення застарілих сесій
export function cleanupSessions(maxAge = 30 * 60 * 1000) {
    return (req, res, next) => {
        const now = new Date();
        const expiredSessions = [];
        
        // Знаходимо застарілі сесії
        for (const [sessionId, session] of sessions.entries()) {
            if (now - session.lastAccessed > maxAge) {
                expiredSessions.push(sessionId);
            }
        }
        
        // Видаляємо застарілі сесії
        expiredSessions.forEach(sessionId => {
            sessions.delete(sessionId);
            console.log(`Expired session removed: ${sessionId}`);
        });
        
        if (expiredSessions.length > 0) {
            console.log(`Cleaned up ${expiredSessions.length} expired sessions`);
        }
        
        next();
    };
}