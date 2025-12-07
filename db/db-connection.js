import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('expenses', 'root', process.env.PASSWORD, {
    host: 'localhost',
    dialect: 'mysql'
});

(async function(){
    try{
        await sequelize.authenticate();
        console.log('Database connection established');
    }catch(error){
        console.log('Database connection failed. Error: ', error.message);
    }
})()

export default sequelize;