//importar la libreria pg para realizar la conexion a postgresql
import pg from 'pg';

//utilizarmos la clase Pool de para que nos permita crear un grupo de conexiones sin necesidad de estar 
// abriendo y cerrando conexiones constantemente

export const pool = new pg.Pool({

    //parametros de conexion
    host: 'localhost',

    //puerto por defecto de postgresql
    port: 5432,

    //nombre de la base de datos
    database: 'ejercicio',

    //usuario de la base de datos
    user: 'postgres',

    //contraseña del usuario
    password: '123456lo'
});