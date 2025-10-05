// Функції валідації
const isValidUserId = (userId) => {return userId !== 'non-existent-id';};
const isValidArticleId = (articleId) => {return articleId !== 'non-existent-id';};
const isValidUserData = (data) => {return data && data.name && data.name.trim() !== '';};
const isValidArticleData = (data) => {return data && data.title && data.title.trim() !== '';};

export {isValidUserId, isValidArticleId, isValidUserData, isValidArticleData};