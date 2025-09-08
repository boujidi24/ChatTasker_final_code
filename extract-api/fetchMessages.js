// fetchMessages.js
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool(); // utilise les variables .env

async function fetchAllMessages() {
  const res = await pool.query('SELECT * FROM messages ORDER BY received_at DESC');
  return res.rows;
}

module.exports = fetchAllMessages;
