// const { Sequelize } = require('sequelize');
// const config = require('./config.json');

// const env = process.env.NODE_ENV || 'development';
// const dbConfig = config[env];

// const sequelize = new Sequelize(
//   dbConfig.database,
//   dbConfig.username,
//   dbConfig.password,
//   {
//     host: dbConfig.host,
//     port: dbConfig.port,
//     dialect: dbConfig.dialect,
//     logging: env === 'development' ? console.log : false,
//   }
// );

// module.exports = sequelize;



require('dotenv').config({
  path: require('path').resolve(__dirname, '../.env')
});

const { Sequelize } = require('sequelize');

const env = process.env.NODE_ENV || 'development';

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    dialect: 'postgres',
    logging: env === 'development' ? console.log : false,
  }
);

module.exports = sequelize;
