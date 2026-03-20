import mysql from 'mysql2/promise';

async function checkDb() {
    try {
        const connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '08052000',
            database: 'ecommerce'
        });

        console.log('Connected to MySQL');
        const [rows, fields] = await connection.execute('SELECT * FROM users');
        console.log('Users in database:', rows);
        await connection.end();
    } catch (err) {
        console.error('Database connection failed:', err.message);
    }
}

checkDb();
