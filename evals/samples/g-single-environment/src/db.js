const { Pool } = require('pg');
// the same live database is used on my laptop and in production
module.exports = new Pool({ connectionString: process.env.DATABASE_URL });
