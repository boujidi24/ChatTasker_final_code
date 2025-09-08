const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',           
  host: 'localhost',
  database: 'taskmate',
  password: 'Asmae',       
  port: 5432,
});

module.exports = pool;
