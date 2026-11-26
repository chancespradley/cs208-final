// db.js
const mysql = require('mysql2');

let pool = null;

// A pool reconnects by itself if the database stops and starts again
function createDbConnection() {
    if (!pool) {
        pool = mysql.createPool({
            host: 'localhost',
            user: 'root',
            password: '12345',
            database: 'cs208demo'
        });
    }
    return pool;
}

// Middleware to attach the pool to the request object
function dbMiddleware(req, res, next) {
    req.db = createDbConnection();
    next();
}

// Close the pool (for graceful shutdown)
function closeDbConnection() {
    if (pool) {
        pool.end(err => {
            if (err) console.error('Error closing database connection:', err);
            else console.log('Database connection closed.');
        });
        pool = null;
    }
}

module.exports = { dbMiddleware, createDbConnection, closeDbConnection };
