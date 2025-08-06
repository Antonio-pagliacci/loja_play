const mysql = require('mysql2');
require('dotenv').config(); 
require('dotenv').config({ path: '../../.env' });

const conn = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

conn.connect((error) => {
    if(error){
        console.log("Erro ao conectar", error.message)
    }else{
        console.log("Conectado ao banco ao MYSQL.")
    }
});

module.exports = conn;