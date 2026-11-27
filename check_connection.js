const db = require('./db');

async function verifyDB() {
    try{
        const [products] = await db.query('SELECT * FROM products');
        console.log('Connected to store_db successfully');
        console.table(products);
        process.exit(0);
    } catch (err){
        console.error('Connection error:', err.message);
        process.exit(1);
    }
}

verifyDB();