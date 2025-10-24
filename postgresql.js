import { pool } from './connectionPostgreSQL.js';
const getusuarios=async()=>{

    try {
        const result = await pool.query('SELECT * FROM usuarios');
        console.log(result.rows);

    }catch (error) {
        console.error(error);
    }

};
getusuarios();