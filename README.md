# Backend - E-commerce de tecnología

API REST desarrollada con **Node.js, Express, Sequelize y MySQL** para administrar los productos y las categorías de un e-commerce de tecnología.

Este proyecto se caracteriza por utilizar **Sequelize como ORM (Object-Relational Mapping)**, lo que permite trabajar con la base de datos mediante modelos de JavaScript, sin tener que escribir manualmente todas las consultas SQL.

## 1. Objetivo del proyecto

Desarrollar el backend de una tienda online de tecnología que permita:

- Obtener todos los productos.
- Consultar productos por ID.
- Crear, modificar y eliminar productos.
- Obtener las categorías.
- Crear, modificar y eliminar categorías.
- Relacionar productos con sus categorías.
- Gestionar imágenes de productos almacenadas localmente.

## 2. Tecnologías utilizadas

- **Node.js:** entorno de ejecución de JavaScript.
- **Express:** framework para crear el servidor y las rutas.
- **Sequelize:** ORM para interactuar con MySQL.
- **MySQL:** sistema de gestión de bases de datos.
- **mysql2:** controlador para conectar Sequelize con MySQL.
- **dotenv:** gestión de variables de entorno.
- **CORS:** permite la comunicación entre frontend y backend.
- **UUID:** generación de identificadores únicos cuando se necesita.
- **MySQL Workbench:** administración de la base de datos.
- **Git y GitHub:** control de versiones.

## 3. Estructura del proyecto

```text
proyecto2/
│
├── controllers/
│   ├── productoController.js
│   └── categoriaController.js
│
├── db/
│   ├── conexión.js
│   ├── association.js
│   └── models/
│       ├── producto.js
│       └── categoria.js
│
├── middleware/
│   ├── validarProductos.js
│   └── validarCategorias.js
│
├── routes/
│   ├── productoRoutes.js
│   └── categoriaRoutes.js
│
├── services/
│   ├── productoService.js
│   └── categoriaService.js
│
├── seeds/
├── seeders/
│
├── public/
│   └── imagenes/
│
├── index.js
├── package.json
└── .env
```

## 4. Desarrollo paso a paso

### Paso 1: Inicialización del proyecto

Se creó el proyecto Node.js utilizando:

```bash
npm init -y
```

Se instalaron las dependencias necesarias:

```bash
npm install express sequelize mysql2 dotenv cors uuid
npm install --save-dev nodemon
```

### Paso 2: Configuración de la conexión a MySQL

Se creó el archivo `db/conexión.js` para establecer la conexión entre Sequelize y MySQL.

Se configuraron los siguientes datos:

- Nombre de la base de datos.
- Usuario.
- Contraseña.
- Host.
- Puerto.
- Dialecto MySQL.

Se utilizó Sequelize para administrar la conexión y las operaciones con la base de datos.

### Paso 3: Variables de entorno

Se creó un archivo `.env` para guardar las credenciales y configuraciones del proyecto.

Ejemplo:

```env
DB_NAME=nombre_base_datos
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_HOST=localhost
DB_PORT=3306
PORT=3000
```

El archivo `.env` contiene información privada y no debe subirse a GitHub.

### Paso 4: Creación de los modelos

Se crearon dos modelos principales:

**Producto (`producto.js`)**

Contiene los siguientes campos:

- nombre
- descripcion
- imagen
- precio
- stock
- categoriaId

**Categoria (`categoria.js`)**

Contiene:

- nombre
- descripcion

Los modelos representan las tablas de MySQL y permiten trabajar con sus registros mediante Sequelize.

### Paso 5: Asociación entre modelos

En el archivo `association.js` se estableció una relación uno a muchos entre categorías y productos.

```js
Categoria.hasMany(Producto, {
    foreignKey: "categoriaId"
});

Producto.belongsTo(Categoria, {
    foreignKey: "categoriaId"
});
```

Esto significa que una categoría puede tener muchos productos y que cada producto pertenece a una categoría.

### Paso 6: Creación de los Services

Se crearon:

- `productoService.js`
- `categoriaService.js`

Los servicios contienen las operaciones para consultar, crear, actualizar y eliminar registros utilizando los modelos de Sequelize.

Esta separación permite organizar mejor la lógica del backend.

### Paso 7: Creación de los Controllers

Se crearon:

- `productoController.js`
- `categoriaController.js`

Los controladores reciben las solicitudes HTTP, utilizan los servicios y devuelven las respuestas correspondientes al frontend.

### Paso 8: Creación de las Routes

Se crearon:

- `productoRoutes.js`
- `categoriaRoutes.js`

Las rutas conectan las solicitudes HTTP con los controladores correspondientes.

Se configuraron los siguientes recursos principales:

```text
/api/productos
/api/categorias
```

Se utilizaron los métodos HTTP:

- GET: obtener información.
- POST: crear registros.
- PUT o PATCH: actualizar registros.
- DELETE: eliminar registros.

### Paso 9: Middleware de validación

Se crearon los archivos:

- `validarProductos.js`
- `validarCategorias.js`

Estos middleware permiten validar los datos antes de realizar operaciones en la base de datos.

Por ejemplo, se controla que los productos tengan nombre y precio, y que las categorías tengan un nombre válido.

### Paso 10: Carga de productos mediante Seeds

Se utilizaron scripts para cargar productos iniciales en la base de datos.

Esto permitió insertar varios productos de tecnología y disponer de información para probar el funcionamiento de la API.

### Paso 11: Configuración de imágenes

Se creó una carpeta pública para almacenar las imágenes de los productos:

```text
public/imagenes/
```

Se configuró Express para permitir el acceso a las imágenes mediante rutas públicas.

Ejemplo:

```js
app.use(
    "/imagenes",
    express.static(path.join(process.cwd(), "public", "imagenes"))
);
```

Las rutas de las imágenes se guardan en la base de datos, por ejemplo:

```text
/imagenes/lenovo.png
/imagenes/hp.png
/imagenes/asus.png
```

De esta manera, el frontend puede mostrar las imágenes de los productos.

### Paso 12: Configuración del servidor

En `index.js` se configuró Express para:

- Importar las dependencias.
- Crear el servidor.
- Configurar CORS.
- Habilitar la recepción de JSON.
- Publicar las imágenes.
- Registrar las rutas de productos y categorías.
- Sincronizar los modelos con MySQL.

Se utilizó:

```js
sequelize.sync({ force: false });
```

Esto permite sincronizar los modelos sin eliminar y recrear las tablas existentes.

## 5. Diferencia entre SQL directo y Sequelize

Una de las características principales de este proyecto es el uso de Sequelize.

En un proyecto con SQL directo se escriben consultas como:

```sql
SELECT * FROM productos;
```

En cambio, con Sequelize se utilizan los modelos de JavaScript:

```js
const productos = await Producto.findAll();
```

Sequelize permite trabajar con la base de datos mediante métodos como:

- `findAll()`: obtiene todos los registros.
- `findByPk()`: busca un registro por su clave primaria.
- `create()`: crea un registro.
- `update()`: actualiza un registro.
- `destroy()`: elimina un registro.

Esto facilita la organización y el mantenimiento del código.

## 6. Ejecución del proyecto

Para ejecutar el backend:

**1.** Instalar las dependencias:

```bash
npm install
```

**2.** Configurar el archivo `.env`.

**3.** Crear la base de datos en MySQL.

**4.** Ejecutar el servidor:

```bash
npm run dev
```

Si todo está correctamente configurado, se mostrarán mensajes similares a:

```text
Conexion exitosa
Tablas sincronizadas
servidor corriendo en http://localhost:3000
```

## 7. Conexión con el Frontend

Este backend se desarrolló para conectarse con un frontend realizado con React y Vite.

Direcciones utilizadas durante el desarrollo:

- Backend: `http://localhost:3000`
- Frontend: `http://localhost:5173`

El frontend consume la API para obtener los productos y las categorías, y utiliza las imágenes proporcionadas por el backend.

## 8. Aprendizajes obtenidos

Durante el desarrollo de este proyecto trabajé con:

- Creación de APIs REST.
- Node.js y Express.
- Conexión con bases de datos MySQL.
- Uso de Sequelize como ORM.
- Creación de modelos y asociaciones.
- Separación de responsabilidades mediante Services, Controllers y Routes.
- Validación de datos mediante Middleware.
- Carga de datos mediante Seeds.
- Configuración de imágenes estáticas.
- Conexión entre frontend y backend.
- Organización y estructura de un proyecto backend.

## 9. Posibles mejoras futuras

Como futuras mejoras se pueden incorporar:

- Autenticación de usuarios.
- Registro e inicio de sesión.
- Roles y permisos.
- Paginación y búsqueda de productos.
- Documentación con Swagger.
- Pruebas automatizadas.
- Despliegue del backend en producción.

---

**Proyecto:** Backend de E-commerce de tecnología.

**Tecnologías principales:** Node.js, Express, Sequelize y MySQL.

**Tipo de proyecto:** API REST.
