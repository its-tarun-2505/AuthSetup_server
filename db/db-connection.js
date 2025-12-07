import { Sequelize } from 'sequelize';

const sequelize = new Sequelize(
    process.env.DB_NAME ,
    process.env.DB_USER ,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST || 'localhost',
        dialect: 'mysql'
    }
);
(async function(){
    try{
        await sequelize.authenticate();
        console.log('Database connection established');
    }catch(error){
        console.log('Database connection failed. Error: ', error.message);
    }
})()

export default sequelize;