import bcrypt from 'bcryptjs';

// Тимчасове сховище користувачів (в продакшені використовуйте базу даних)
let users = [];

let nextUserId = 1;

// Функція ініціалізації демо користувачів
async function initializeDemoUsers() {
    if (users.length === 0) {
        const adminPasswordHash = await hashPassword('admin123');
        const userPasswordHash = await hashPassword('user123');
        
        users = [
            {
                id: nextUserId++,
                email: 'admin@gmail.com',
                password: adminPasswordHash,
                name: 'Адміністратор',
                role: 'admin',
                createdAt: new Date('2025-01-01').toISOString()
            },
            {
                id: nextUserId++,
                email: 'user@gmail.com',
                password: userPasswordHash,
                name: 'Звичайний користувач',
                role: 'user',
                createdAt: new Date('2025-01-15').toISOString()
            }
        ];
        
        nextUserId = 3; // Наступний ID для нових користувачів
        console.log('Demo users initialized with correct password hashes');
    }
}

// Функція для хешування пароля
export async function hashPassword(password) {
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
}

// Функція для перевірки пароля
export async function comparePassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
}

// Знайти користувача за email
export async function findUserByEmail(email) {
    await initializeDemoUsers();
    return users.find(user => user.email.toLowerCase() === email.toLowerCase());
}

// Знайти користувача за ID
export async function findUserById(id) {
    await initializeDemoUsers();
    return users.find(user => user.id === parseInt(id));
}

// Створити нового користувача
export async function createUser(userData) {
    await initializeDemoUsers();
    const { email, password, name, role = 'user' } = userData;
    
    // Перевіряємо, чи не існує вже користувач з таким email
    if (await findUserByEmail(email)) {
        throw new Error('Користувач з таким email вже існує');
    }
    
    // Хешуємо пароль
    const hashedPassword = await hashPassword(password);
    
    // Створюємо нового користувача
    const newUser = {
        id: nextUserId++,
        email: email.toLowerCase(),
        password: hashedPassword,
        name,
        role,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    
    // Повертаємо користувача без пароля
    const { password: _, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
}

// Аутентифікувати користувача
export async function authenticateUser(email, password) {
    await initializeDemoUsers();
    const user = await findUserByEmail(email);
    
    if (!user) {
        throw new Error('Користувача не знайдено');
    }
    
    const isValidPassword = await comparePassword(password, user.password);
    
    if (!isValidPassword) {
        throw new Error('Невірний пароль');
    }
    
    // Повертаємо користувача без пароля
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
}

// Отримати всіх користувачів (без паролів)
export async function getAllUsers() {
    await initializeDemoUsers();
    return users.map(user => {
        const { password: _, ...userWithoutPassword } = user;
        return userWithoutPassword;
    });
}

// Оновити користувача
export function updateUser(id, updateData) {
    const userIndex = users.findIndex(user => user.id === parseInt(id));
    
    if (userIndex === -1) {
        throw new Error('Користувача не знайдено');
    }
    
    // Не дозволяємо оновлювати пароль через цю функцію
    const { password, ...safeUpdateData } = updateData;
    
    users[userIndex] = { ...users[userIndex], ...safeUpdateData };
    
    const { password: _, ...userWithoutPassword } = users[userIndex];
    return userWithoutPassword;
}

// Видалити користувача
export function deleteUser(id) {
    const userIndex = users.findIndex(user => user.id === parseInt(id));
    
    if (userIndex === -1) {
        throw new Error('Користувача не знайдено');
    }
    
    users.splice(userIndex, 1);
    return true;
}