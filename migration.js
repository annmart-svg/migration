const { Sequelize, DataTypes } = require('sequelize');

// 1. Налаштування підключення
// ВАЖЛИВО: Перевір свій пароль від MySQL. Якщо пароля немає, залиши порожні лапки ''
const sequelize = new Sequelize('test_db', 'root', 'ТВІЙ_ПАРОЛЬ', {
    host: '127.0.0.1',
    dialect: 'mysql'
});

// 2. Опис структури (Модель)
const User = sequelize.define('User', {
    username: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        unique: true,
        validate: { isEmail: true } // Це вбудована валідація бази
    }
});

// 3. Функція міграції
async function runMigration() {
    try {
        await sequelize.authenticate();
        console.log('✅ З’єднання з MySQL встановлено!');

        // sync({ alter: true }) — це і є команда міграції. 
        // Вона перевіряє код і сама створює таблицю в базі.
        await sequelize.sync({ alter: true });
        console.log('🚀 Міграція завершена: Таблиця Users готова.');

        // Спробуємо додати запис
        const newUser = await User.create({
            username: 'Dmitry_Expert',
            email: 'dima_new@example.com'
        });
        console.log('👤 Користувача збережено в БД:', newUser.toJSON());

    } catch (error) {
        console.error('❌ Помилка міграції:', error.message);
        console.log('💡 Підказка: Переконайся, що в MySQL створена база даних "test_db"');
    } finally {
        await sequelize.close();
    }
}

runMigration();