import {Router} from 'express';

const userRouter = Router();

// Тестові дані користувачів
const mockUsers = [
    {
        id: 1,
        name: 'Іван Петренко',
        email: 'ipetrenko@gmail.com',
        role: 'admin',
        bio: 'Розробник у Node.js та React.',
        registeredAt: '2025-01-15',
        skills: ['JavaScript', 'Node.js', 'React', 'MongoDB'],
        projects: ['E-commerce Platform', 'Task Management System']
    },
    {
        id: 2,
        name: 'Марія Коваленко',
        email: 'mkovalenko@gmail.com',
        role: 'user',
        bio: 'Frontend розробник, спеціалізується на Vue.js та дизайні UX/UI.',
        registeredAt: '2025-03-22',
        skills: ['Vue.js', 'CSS3', 'UX/UI Design', 'Figma'],
        projects: ['Corporate Website', 'Mobile App Design']
    },
    {
        id: 3,
        name: 'Олексій Сидоренко',
        email: 'osydorenko@gmail.com',
        role: 'user',
        bio: 'Backend розробник, працює з Python та Django.',
        registeredAt: '2025-02-10',
        skills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
        projects: ['API Management System', 'Data Analytics Dashboard']
    }
];

// Маршрути для users без аутентифікації
userRouter.get('/', (req, res) => {
    res.render('users/index', { 
        title: 'Список користувачів',
        users: mockUsers,
        user: req.user || null
    });
});

// Маршрути для users/:userId без аутентифікації
userRouter.get('/:userId', (req, res) => {
    const {userId} = req.params;
    const user = mockUsers.find(u => u.id === parseInt(userId));
    
    if (!user) {
        return res.status(404).render('error', { 
            title: 'Користувач не знайдений',
            message: `Користувач з ID ${userId} не існує`,
            statusCode: 404,
            user: req.user || null
        });
    }
    
    res.render('users/show', { 
        title: `Користувач: ${user.name}`,
        user: req.user || null,
        userDetails: user
    });
});

export {userRouter};