// importamos express
import express from 'express';

//importar la conexion a postgresql
import { pool } from './connectionPostgreSQL.js';

//importar cors para permitir solicitudes desde otros dominios
import cors from 'cors';


// crear una instancia
const app = express();

//definir el puerto
const PORT = 3000;

//permite que Express entienda los datos en formato JSON
app.use(express.json());

//usar cors
app.use(cors({
  origin: 'http://localhost:4200',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

//crear una ruta para obtener los usuarios de la base de datos en formato JSON
app.get('/api/data', async (req, res) => {

    try {
        const result = await pool.query('SELECT * FROM usuarios');
        res.json(result.rows); //enviar los datos en formato JSON
    } catch (error) {
        console.error('error al obtener los usuarios: ', error);
        res.status(500).send('Error al obtener los usuarios');
    }

});


//agregar nuevo usuario
app.post('/api/data', async (req, res) => {
    try {
        const { nombre, correo, edad } = req.body;
        const result = await pool.query(
            'INSERT INTO usuarios (nombre, correo, edad) VALUES ($1, $2, $3) RETURNING *',
            [nombre, correo, edad]
        );
        res.json(result.rows[0]);
    } catch (error) {
        console.error('error al agregar el usuario: ', error);
        res.status(500).send('Error al agregar el usuario');
    }
});

//actualizar usuario
app.put('/api/data/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, correo, edad } = req.body;
        const result = await pool.query(
            'UPDATE usuarios SET nombre = $1, correo = $2, edad = $3 WHERE id = $4 RETURNING *',
            [nombre, correo, edad, id]
        );
        res.json(result.rows[0]);
    } catch (error) {
        console.error('error al actualizar el usuario: ', error);
        res.status(500).send('Error al actualizar el usuario');
    }
});

//eliminar usuario
app.delete('/api/data/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM usuarios WHERE id = $1', [id]);
        res.json({ message: 'Usuario eliminado correctamente' });      

    }catch (error) {
        console.error('error al eliminar el usuario: ', error);
        res.status(500).send('Error al eliminar el usuario');
    }
});


//podemos a escuchar la aplicacion 
app.listen(PORT, () => {
    console.log('Servidor corriendo en el puerto http://localhost:3000');
})
