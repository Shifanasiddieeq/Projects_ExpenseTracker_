const { Client } = require('pg');
require('dotenv').config();

const createDatabase = async () => {
    
    const client = new Client({
        database: 'postgres',
    });

    try {
        await client.connect();
        console.log('Connected to default postgres database.');

        const dbName = process.env.PGDATABASE;
        const res = await client.query(`SELECT 1 FROM pg_database WHERE datname = '${dbName}'`);

        if (res.rowCount === 0) {
            console.log(`Database ${dbName} does not exist. Creating...`);
            await client.query(`CREATE DATABASE "${dbName}"`);
            console.log(`Database ${dbName} created successfully.`);
        } else {
            console.log(`Database ${dbName} already exists.`);
        }
    } catch (err) {
        console.error('Error creating database:', err.message);
    } finally {
        await client.end();
    }
};

createDatabase();
