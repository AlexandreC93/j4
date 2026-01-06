const { DataSource } = require('typeorm');
const path = require('path');

const AppDataSource = new DataSource({
    type: 'sqlite',
    database: 'database.sqlite',
    synchronize: true, // Dev only
    logging: false,
    entities: [path.join(__dirname, '../entities/**/*.js')],
    subscribers: [],
    migrations: [],
});

module.exports = AppDataSource;
