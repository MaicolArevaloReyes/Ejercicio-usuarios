# Ejercicio de desarrollador junior fullstack

Este proyecto es una aplicación web que permite **gestionar usuarios** (crear, listar, editar y eliminar) mediante un **frontend en Angular**, un **backend en Node.js con Express**, y una **base de datos PostgreSQL**, con varias funciones en **java**  
Se implementó un diseño moderno con modales y notificaciones tipo *toast*.

---

## Tecnologías utilizadas

### Frontend
- **Angular 17+**
- **HTML5, CSS3, TypeScript**
- **Componentes standalone y servicios HTTP**

### Backend
- **Node.js 20+**
- **Express**
- **pg (PostgreSQL Client para Node.js)**
- **Cors**
- **Apache NetBeans IDE 27**

### Base de datos
- **PostgreSQL 14+**




# Backend

## Antes de todo tener instaladas las siguientes herramientas necesarias

Antes de ejecutar el proyecto, asegúrate de tener instaladas las siguientes herramientas:

- [Node.js](https://nodejs.org/) v18 o superior  
- [PostgreSQL](https://www.postgresql.org/) v12 o superior  
- [Angular CLI](https://angular.io/cli)
- [Apache NetBeans 27](https://netbeans.apache.org/front/main/index.html)

## Estructura general del proyecto

En esta parte por diferentes motivos de tiempo realice el proyecto un poco desordenado ya que la estructura esta revuelta:


back
│
├──frontend-usuarios
|   ├──.angular
|   ├──.vscode
|   ├──.node_modules
|   ├──public
│   ├── src
│   │   ├── app
│   │   │   ├── components/usuarios
│   │   │   │   ├── usuarios.spec.ts
│   │   │   │   ├── usuarios.ts
│   │   │   │   ├── usuarios.html
│   │   │   │   └── usuarios.css
│   │   │   │   
│   │   │   ├── services
│   │   │   │   └── usuario.ts
|   |   |   |   └── usuario.spec.ts
|   |   |   |
│   │   │   ├── app.config.server.ts
│   │   │   ├── app.config.ts
│   │   │   ├── app.css
│   │   │   ├── app.html
│   │   │   ├── app.routes.server.ts
│   │   │   ├── app.spec.ts
│   │   │   ├── app.ts
│   │   │   └── app.routes.ts
|   |   |   
│   │   ├── index.html
│   │   ├── main.server.ts
│   │   ├── main.ts
│   │   ├── server.ts
│   │   └── styles.css
│   │
│   ├── .editorconfig
│   ├── .gitignore
│   ├── angular.json
│   ├── package.json
│   ├── package-lock.json
│   ├── tsconfig.json
│   ├── tsconfig.app.json
│   ├── tsconfig.spec.json
│   └── README.md
│   
├──app.js
├──connectionPostgreSQL.js
├──postgresql.js
├──package.json
├──package-lock.json
├──node_modules
└──ejercicio




## 1. Crear la base de datos y la tabla `usuarios`

Abre **pgAdmin** o la **consola de PostgreSQL** y ejecuta los siguientes comandos:

sql
CREATE DATABASE ejercicio;

\c ejercicio;

CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  correo VARCHAR(100) UNIQUE NOT NULL,
  edad INT CHECK (edad > 0)
);

## 2. Crear el crud en java para poder modificar elementos

Abrir **Apache NetBeans** y crear un proyecto donde dentro de el se va generar diferentes clases una para la conexion con la base de datos de **PostgreSQL**, otra la las variables que tiene el contenido de usuarios, y despues otra clase donde se implementan las funciones nesarias de **Mostrar** la base de datos, **Modificar** los usuarios registrados, **Eliminar** cualquier usuarios ya ingresado y por ultimo **Agregar** un nuevo usuario a la base de datos. 

## Clase de la conexion


    public class Conexion {
    
        Connection conectar = null;
        String usuario = "postgres";
        String contrasena = "123456lo";
        String database = "ejercicio";
        String ip = "localhost";
        String puerto = "5432";
        
        String cadena = "jdbc:postgresql://" + ip + ":" +puerto+ "/" +database;
        
        public Connection establecerConexion (){
            
            try {
                
                Class.forName("org.postgresql.Driver");
                
                conectar = DriverManager.getConnection(cadena, usuario, contrasena);
                System.out.println("conexion de base de datos correctamente" + database);
                
                
            } catch (Exception e) {
                
                System.out.println("error de conexion" + e.getMessage());
            }
            
            return conectar; 
     }   
    }


## Clase de las funciones

    public class PersonasDAO {
    
        /*crear una objeto con la clase conexion*/
        Conexion conexion = new Conexion();
        
        /*insertar persona a la base de datos*/
        public void instarpersona (Personas personas) {
            
            String sql = "INSERT INTO usuarios (nombre, correo, edad) VALUES (?, ?, ?)";
            
            try (Connection conn = conexion.establecerConexion();
                    PreparedStatement ps = conn.prepareStatement(sql)){
                
                /*datos que toca ingresar para agregar una persona*/
                ps.setString(1, personas.getNombre());
                ps.setString(2, personas.getCorreo());
                ps.setInt(3, personas.getEdad());
                
                /*actualizar la base de datos*/
                ps.executeUpdate();
                
                /*imprimir si se agrego correctamente*/
                System.out.println("usuario ingresado correctamente");
            
                
            } catch (SQLException e) {
                
                System.out.println("error al insertar" + e.getMessage());
                
            }
        }
        
        /*mostrar todas las personas de la base de datos de usuarios*/
        public List<Personas> listarPersonas (){
            
            List<Personas> lista = new ArrayList<>();
            String sql = "SELECT * FROM usuarios";
            
            
            try (Connection conn = conexion.establecerConexion();
                Statement st = conn.createStatement();
                ResultSet rs = st.executeQuery(sql)) {
                
                while (rs.next()){
                    
                    Personas personas = new Personas (
                    
                    rs.getInt("Id"),
                    rs.getString("nombre"),
                    rs.getString("correo"),
                    rs.getInt("edad")
                
                    );
                    lista.add(personas);
                }
                
            }catch (SQLException e){
                
                System.out.println("error al listar" + e.getMessage());
                
            }
            
            return lista;  
        }
        
        /*modificar las personas de la base de datos usuarios*/
        public void actualizarPersona (Personas personas){
            
            String sql = "UPDATE usuarios SET nombre=?, correo=?, edad=? WHERE id=?";
            
            try (Connection conn = conexion.establecerConexion();
                PreparedStatement ps = conn.prepareStatement(sql)){
                
                ps.setString(1, personas.getNombre());
                ps.setString(2, personas.getCorreo());
                ps.setInt(3, personas.getEdad());
                ps.setInt(4, personas.getId());
                
                int filas = ps.executeUpdate();
                
                
                /*utilizar un if para saber si se elimino o no la peronsa*/
                if (filas > 0){
                    
                    System.out.println("eliminacion de persona correctamente");
                    
                }else {
                    
                    System.out.println("persona con ID no encontrado");
                    
                }
                
            } catch (Exception e) {
                
                System.out.println("error en modificar: " + e.getMessage());
                
            }
        }
        
        
        /*eliminacion de persona de la base de datos usurios*/
        public void eliminarPersona (int id) {
            
            String sql= "DELETE FROM usuarios WHERE id=?";
            try (Connection conn = conexion.establecerConexion();
                PreparedStatement ps = conn.prepareStatement(sql)){
                
                ps.setInt(1, id);
                
                int filas = ps.executeUpdate();
                
                if (filas > 0){
                    System.out.println("eliminacion de perona en la base de datos usuarios correctamente");
                }else {
                    System.out.println("no se encontro la persona con ese ID");
                }
                
            }catch(SQLException e){
                System.out.println("error al eliminar una persona" + e.getMessage());
            }
            
            
        }
    }

esto es algunas de las principales clases que se utilizaron para poder vincular la base de datos con java y para poder realizar las funciones que se tienen en cuenta para cumplir con el objetivo principal.


## 3 Configuraicon del Backend (Node.js + Express)
El backend del proyecto está desarrollado con Node.js, utilizando el framework Express para la creación del servidor y el paquete pg para conectarse a la base de datos PostgreSQL.
Este microservicio gestiona todas las operaciones CRUD (Crear, Leer, Actualizar y Eliminar) sobre la tabla usuarios.

## Instalar las dependencias

Para esto abrirmos la terminar dentro de la carpeta del proyecto:

    cd backend
    npm init -y
    npm install express cors pg dotenv nodemon

Estas dependencias cumplen ciertas funciones como la de crear un servidor web, la comunicacion entre el fronted y el backend,el cliente oficial de PostgreSQL para Node.js, el reinicio del servidor automaticamente, etc.

## Configuracion de la conexion de la base de datos

se crea un archivo donde se colocan las credenciales de la base de datos:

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


## Creacion de components

para la realizacion de las funciones que se encuentran en Apache NetBeans donde se ejecutan los metodos **GET, POST, PUT, DELETE**

    import { Component, OnInit } from '@angular/core';
    import { CommonModule } from '@angular/common';
    import { FormsModule } from '@angular/forms';
    import { Usuario, UsuarioService } from '../../services/usuario';

    @Component({
    selector: 'app-usuarios',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './usuarios.html',
    styleUrls: ['./usuarios.css']
    })
    export class UsuariosComponent implements OnInit {
    usuarios: Usuario[] = [];
    nuevoUsuario: Usuario = { nombre: '', correo: '', edad: 0 };
    editando: boolean = false;
    usuarioEditado: Usuario | null = null;

    // Variables para notificaciones tipo toast
    mostrarToast: boolean = false;
    mensajeToast: string = '';
    tipoToast: string = 'success';

    constructor(private usuarioService: UsuarioService) {}

    ngOnInit(): void {
        this.obtenerUsuarios();
    }

    mostrarNotificacion(
        mensaje: string,
        tipo: 'success' | 'error' | 'warning' | 'info' = 'success'
    ) {
        this.mensajeToast = mensaje;
        this.tipoToast = tipo;
        this.mostrarToast = true;

        // Se oculta automáticamente después de 3 segundos
        setTimeout(() => (this.mostrarToast = true), 30000);
    }


    //Obtener usuarios desde el backend
    obtenerUsuarios(): void {
        this.usuarioService.getUsuarios().subscribe({
        next: (data) => {
            this.usuarios = data;
            this.mostrarNotificacion('Usuarios cargados correctamente', 'success');
        },
        error: () => {
            this.mostrarNotificacion('Error al cargar usuarios', 'error');
        }
        });
    }

    //Agregar usuario
    agregarUsuario(): void {
        if (
        !this.nuevoUsuario.nombre.trim() ||
        !this.nuevoUsuario.correo.trim() ||
        this.nuevoUsuario.edad <= 0
        ) {
        this.mostrarNotificacion('Por favor, complete todos los campos correctamente', 'warning');
        return;
        }

        this.usuarioService.addUsuario(this.nuevoUsuario).subscribe({
        next: () => {
            this.mostrarNotificacion('Usuario agregado correctamente', 'success');
            this.obtenerUsuarios();
            this.nuevoUsuario = { nombre: '', correo: '', edad: 0 };
        },
        error: (err) => {
            console.error('Error al agregar usuario:', err);
            this.mostrarNotificacion('Error al agregar usuario', 'error');
        }
        });
    }


    //Eliminar usuario
    eliminarUsuario(id?: number): void {
        if (!id) return;

        const confirmar = window.confirm('¿Deseas eliminar este usuario de forma permanente?');
        if (!confirmar) return;

        this.usuarioService.deleteUsuario(id).subscribe({
        next: () => {
            this.mostrarNotificacion('Usuario eliminado correctamente', 'success');
            this.obtenerUsuarios();
        },
        error: (err) => {
            console.error('Error al eliminar usuario:', err);
            this.mostrarNotificacion('Error al eliminar usuario', 'error');
        }
        });
    }

    //Editar usuario (abrir modal)
    editarUsuario(usuario: Usuario): void {
        this.editando = true;
        this.usuarioEditado = { ...usuario }; // copia del usuario
    }

    //Actualizar usuario (guardar cambios)
    actualizarUsuario(): void {
        if (!this.usuarioEditado?.id) return;

        this.usuarioService.updateUsuario(this.usuarioEditado.id, this.usuarioEditado).subscribe({
        next: () => {
            this.mostrarNotificacion('Usuario actualizado correctamente', 'success');
            this.obtenerUsuarios();
            this.cancelarEdicion();
        },
        error: (err) => {
            console.error('Error al actualizar usuario:', err);
            this.mostrarNotificacion('Error al actualizar usuario', 'error');
        }
        });
    }

    //Cancelar edición
    cancelarEdicion(): void {
        this.editando = false;
        this.usuarioEditado = null;
    }
    }

## Creacion de services

    import { Injectable } from '@angular/core';
    import { HttpClient } from '@angular/common/http';
    import { Observable } from 'rxjs';


    //interfaz para definir la estructura de un usuario
    export interface Usuario {
    id?: number;
    nombre: string;
    correo: string;
    edad: number;
    }

    @Injectable({
    providedIn: 'root'
    })
    export class UsuarioService {

    private apiUrl = 'http://localhost:3000/api/data'; //url del microservicio

    constructor(private http: HttpClient) { }

    //obtener todos los usuarios
    getUsuarios(): Observable<Usuario[]> {
        return this.http.get<Usuario[]>(this.apiUrl);
    }

    //agregar un nuevo usuario
    addUsuario(usuario: Usuario): Observable<Usuario> {
        return this.http.post<Usuario>(this.apiUrl, usuario);
    }

    //actualizar un usuario existente
    updateUsuario(id: number, usuario: Usuario): Observable<Usuario> {
        const url = `${this.apiUrl}/${id}`;
        return this.http.put<Usuario>(url, usuario);
    }

    //eliminar un usuario
    deleteUsuario(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
    }

## agregar script y iniciar el sevidor 

Abre el archivo package.json y agrega el script de inicio:

    "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
    }

Ahora puedes iniciar el servidor en modo desarrollo con:

    npm run dev

## Ejecutar el backend

Para iniciar el servidor:

    npm run dev

El servidor se ejecutará en:

    http://localhost:3000

## Verificación de funcionamiento

Abre tu navegador o Postman y prueba el endpoint:

GET http://localhost:3000/api/data


Deberías obtener una respuesta en formato JSON como:

    [
    {
        "id": 1,
        "nombre": "Maicol Arevalo",
        "correo": "maicolarevalo0701@gmail.com",
        "edad": 25
    }
    ]




# Frontend

## 1 Crear el proyecto Angular 

    # Crear el proyecto
    ng new frontend-usuarios --routing=false --style=css

    # Entrar en la carpeta
    cd frontend-usuarios

## 2 Instalar dependencias basicas 

    npm install

## 3 Generar el servicio

Recomendado: crear un servicio central para todas las llamadas HTTP (mantiene el código limpio).

    # Generar servicio 
    ng generate service services

## Archivo usuario.ts 

    import { Injectable } from '@angular/core';
    import { HttpClient } from '@angular/common/http';
    import { Observable } from 'rxjs';


    //interfaz para definir la estructura de un usuario
    export interface Usuario {
    id?: number;
    nombre: string;
    correo: string;
    edad: number;
    }

    @Injectable({
    providedIn: 'root'
    })
    export class UsuarioService {

    private apiUrl = 'http://localhost:3000/api/data'; //url del microservicio

    constructor(private http: HttpClient) { }

    //obtener todos los usuarios
    getUsuarios(): Observable<Usuario[]> {
        return this.http.get<Usuario[]>(this.apiUrl);
    }

    //agregar un nuevo usuario
    addUsuario(usuario: Usuario): Observable<Usuario> {
        return this.http.post<Usuario>(this.apiUrl, usuario);
    }

    //actualizar un usuario existente
    updateUsuario(id: number, usuario: Usuario): Observable<Usuario> {
        const url = `${this.apiUrl}/${id}`;
        return this.http.put<Usuario>(url, usuario);
    }

    //eliminar un usuario
    deleteUsuario(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
    }

## Agregar y asegurar que HttpClient esté disponible

Si usas bootstrapApplication.
En main.ts:

    import { provideHttpClient } from '@angular/common/http';

    bootstrapApplication(AppComponent, {
    providers: [ provideHttpClient() ]
    });


Si no importas/provees HttpClient, tu servicio lanzará error de inyección.

## 4 Generar el componente de usuarios

Puedes crear un componente standalone o uno clásico:

    ng generate component components/usuarios --standalone

Ejemplo simplificado del componente:

    import { Component, OnInit } from '@angular/core';
    import { CommonModule } from '@angular/common';
    import { FormsModule } from '@angular/forms';
    import { Usuario, UsuarioService } from '../../services/usuario';

    @Component({
    selector: 'app-usuarios',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './usuarios.html',
    styleUrls: ['./usuarios.css']
    })
    export class UsuariosComponent implements OnInit {
    usuarios: Usuario[] = [];
    nuevoUsuario: Usuario = { nombre: '', correo: '', edad: 0 };
    editando: boolean = false;
    usuarioEditado: Usuario | null = null;

    // Variables para notificaciones tipo toast
    mostrarToast: boolean = false;
    mensajeToast: string = '';
    tipoToast: string = 'success';

    constructor(private usuarioService: UsuarioService) {}

    ngOnInit(): void {
        this.obtenerUsuarios();
    }

    mostrarNotificacion(
        mensaje: string,
        tipo: 'success' | 'error' | 'warning' | 'info' = 'success'
    ) {
        this.mensajeToast = mensaje;
        this.tipoToast = tipo;
        this.mostrarToast = true;

        // Se oculta automáticamente después de 3 segundos
        setTimeout(() => (this.mostrarToast = true), 30000);
    }


    //Obtener usuarios desde el backend
    obtenerUsuarios(): void {
        this.usuarioService.getUsuarios().subscribe({
        next: (data) => {
            this.usuarios = data;
            this.mostrarNotificacion('Usuarios cargados correctamente', 'success');
        },
        error: () => {
            this.mostrarNotificacion('Error al cargar usuarios', 'error');
        }
        });
    }

    //Agregar usuario
    agregarUsuario(): void {
        if (
        !this.nuevoUsuario.nombre.trim() ||
        !this.nuevoUsuario.correo.trim() ||
        this.nuevoUsuario.edad <= 0
        ) {
        this.mostrarNotificacion('Por favor, complete todos los campos correctamente', 'warning');
        return;
        }

        this.usuarioService.addUsuario(this.nuevoUsuario).subscribe({
        next: () => {
            this.mostrarNotificacion('Usuario agregado correctamente', 'success');
            this.obtenerUsuarios();
            this.nuevoUsuario = { nombre: '', correo: '', edad: 0 };
        },
        error: (err) => {
            console.error('Error al agregar usuario:', err);
            this.mostrarNotificacion('Error al agregar usuario', 'error');
        }
        });
    }


    //Eliminar usuario
    eliminarUsuario(id?: number): void {
        if (!id) return;

        const confirmar = window.confirm('¿Deseas eliminar este usuario de forma permanente?');
        if (!confirmar) return;

        this.usuarioService.deleteUsuario(id).subscribe({
        next: () => {
            this.mostrarNotificacion('Usuario eliminado correctamente', 'success');
            this.obtenerUsuarios();
        },
        error: (err) => {
            console.error('Error al eliminar usuario:', err);
            this.mostrarNotificacion('Error al eliminar usuario', 'error');
        }
        });
    }

    //Editar usuario (abrir modal)
    editarUsuario(usuario: Usuario): void {
        this.editando = true;
        this.usuarioEditado = { ...usuario }; // copia del usuario
    }

    //Actualizar usuario (guardar cambios)
    actualizarUsuario(): void {
        if (!this.usuarioEditado?.id) return;

        this.usuarioService.updateUsuario(this.usuarioEditado.id, this.usuarioEditado).subscribe({
        next: () => {
            this.mostrarNotificacion('Usuario actualizado correctamente', 'success');
            this.obtenerUsuarios();
            this.cancelarEdicion();
        },
        error: (err) => {
            console.error('Error al actualizar usuario:', err);
            this.mostrarNotificacion('Error al actualizar usuario', 'error');
        }
        });
    }

    //Cancelar edición
    cancelarEdicion(): void {
        this.editando = false;
        this.usuarioEditado = null;
    }
    }

## 5 Configurar environment para la URL del API 

En src/environments/environment.ts:

    export const environment = {
    production: false,
    apiUrl: 'http://localhost:3000/api/data'
    };

Y en el servicio:

    import { environment } from '../../environments/environment';
    private apiUrl = environment.apiUrl;

Así, cuando generes build de producción, cambias environment.prod.ts.

## 6 Opcion para CORS / Proxy

Habilitar CORS en backend 

En tu index.js backend:

    import cors from 'cors';
    app.use(cors({
    origin: 'http://localhost:4200',
    methods: ['GET','POST','PUT','DELETE'],
    credentials: true
    }));

## 7 Comandos para ejecutar el frontend

    # dentro de frontend/
    npm install
    ng serve
    # abrir: http://localhost:4200


## Probar la plataforma 

    ng serve

    Abrir http://localhost:4200

    Usar formulario para Agregar, botón Editar para modificar (abrirá modal), botón Eliminar para confirmar y borrar.

    Observar notificaciones toast y que la tabla se actualiza.