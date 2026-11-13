Backend - E-commerce de tecnología (proyecto2)
API REST desarrollada con Node.js, Express, Sequelize y MySQL para
administrar los productos y las categorías de un e-commerce de
tecnología.

Este proyecto se diferencia de un backend que ejecuta consultas SQL
directamente porque utiliza Sequelize como ORM (Object-Relational
Mapping). Sequelize permite definir modelos en JavaScript, establecer
relaciones entre ellos y realizar operaciones sobre la base de datos sin
escribir manualmente cada consulta SQL.
1. Objetivo del proyecto
Construir el backend de una tienda online de tecnología que permita:
- Obtener el listado de productos.
- Consultar un producto por su identificador.
- Crear, modificar y eliminar productos.
- Obtener las categorías.
- Crear, modificar y eliminar categorías.
- Relacionar productos con sus categorías.
- Servir imágenes almacenadas localmente en el proyecto.
La API está preparada para comunicarse con el frontend desarrollado con
React.
2. Tecnologías y herramientas utilizadas
  Tecnología / herramienta            Uso
  Node.js                             Entorno para ejecutar JavaScript en
el servidor.

  Express                             Creación del servidor y definición
de las rutas de la API.

  Sequelize                           ORM utilizado para trabajar con
MySQL mediante modelos de
JavaScript.

  MySQL                               Sistema de gestión de la base de
datos relacional.

  mysql2                              Driver que permite la conexión
entre Sequelize y MySQL.

  dotenv                              Lectura de variables de entorno
desde un archivo .env.

  CORS                                Permite las solicitudes del
frontend desde otro origen.

  uuid                                Generación de identificadores
únicos cuando se necesita.

  Git y GitHub                        Control de versiones y publicación
del código.
MySQL Workbench                     Administración y consulta de la
base de datos.
3. Organización de carpetas
La estructura principal del backend quedó organizada de la siguiente
manera:
proyecto2/
├── controllers/
│   ├── productoController.js
│   └── categoriaController.js
├── db/
│   ├── conexión.js
│   ├── association.js
│   └── models/
│       ├── producto.js
│       └── categoria.js
├── middleware/
│   ├── validarProductos.js
│   └── validarCategorias.js
├── routes/
│   ├── productoRoutes.js
│   └── categoriaRoutes.js
├── services/
│   ├── productoService.js
│   └── categoriaService.js
├── seeds/
├── seeders/
├── public/
│   └── imagenes/
├── index.js
├── package.json
└── .env
La estructura refleja los archivos y carpetas utilizados durante el
desarrollo. Los nombres o contenidos pueden variar según la versión
final del repositorio.

¿Qué responsabilidad tiene cada carpeta?
- controllers: reciben las solicitudes HTTP, llaman a los
  servicios y devuelven las respuestas al cliente.
- services: contienen las operaciones de acceso y gestión de los
  datos.
- routes: definen las direcciones de la API y conectan cada ruta
  con su controlador y sus validaciones.
- middleware: comprueban que los datos recibidos cumplan las
  condiciones necesarias antes de continuar.
- db: contiene la conexión con la base de datos, las asociaciones
  y los modelos de Sequelize.
- models: describen las tablas y los campos que se utilizan desde
  JavaScript.
- seeds / seeders: contienen scripts utilizados para cargar datos
  iniciales de prueba.
- public/imagenes: almacena las imágenes locales de los productos.
- index.js: configura y pone en marcha el servidor Express.
4. Paso a paso del desarrollo
Paso 1. Crear el proyecto e instalar dependencias
Se inició el proyecto Node.js y se instalaron las dependencias
necesarias:
npm init -y
npm install express sequelize mysql2 dotenv cors uuid
npm install --save-dev nodemon
Se configuró el script de desarrollo en package.json para ejecutar el
servidor con:
npm run dev
Paso 2. Configurar las variables de entorno
Se creó un archivo .env para guardar los datos de conexión a MySQL sin
escribir credenciales directamente en el código.

Ejemplo de configuración:
DB_NAME=nombre_de_la_base
DB_USER=usuario_mysql
DB_PASSWORD=contraseña_mysql
DB_HOST=localhost
DB_PORT=3306
PORT=3000
Los valores deben reemplazarse por los de la instalación local. El
archivo .env no debe subirse a GitHub. Se puede incluir un
.env.example con valores de ejemplo y sin contraseñas reales.
Paso 3. Crear la conexión con Sequelize
Dentro de db/conexión.js se configuró Sequelize con el nombre de la
base de datos, el usuario, la contraseña, el host, el puerto y el
dialecto mysql.

Sequelize utiliza el dialecto de MySQL para comunicarse con el motor de
base de datos.

Ejemplo ilustrativo:
import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 3306,
    dialect: "mysql",
    logging: false
  }
);

export default sequelize;
La conexión se comprueba desde el servidor. Si la configuración es
correcta, Sequelize puede comunicarse con MySQL.
Paso 4. Crear los modelos
Se crearon los modelos Producto y Categoria dentro de db/models/.

Un modelo representa una tabla de la base de datos y define los campos,
sus tipos y las restricciones.

Modelo Producto

Entre sus campos se definieron:
- nombre: nombre del producto.
- descripcion: descripción del producto.
- imagen: ruta de la imagen.
- precio: precio del producto.
- stock: cantidad disponible.
- categoriaId: identificador de la categoría relacionada.
La tabla utiliza los nombres de fecha creado_en y actualizado_en
para sus marcas de tiempo.

Modelo Categoria

Se definieron, entre otros, los campos:
- nombre: nombre de la categoría, con restricción de unicidad.
- descripcion: descripción de la categoría.
Paso 5. Establecer la asociación entre modelos
En db/association.js se configuró una relación uno a muchos:
Categoria.hasMany(Producto, {
  foreignKey: "categoriaId"
});

Producto.belongsTo(Categoria, {
  foreignKey: "categoriaId"
});
Esto significa que:
- Una categoría puede tener muchos productos.
- Cada producto pertenece a una categoría.
- La relación se establece mediante la clave foránea categoriaId en
  la tabla de productos.
Paso 6. Crear los servicios
Se organizaron las operaciones de productos y categorías en archivos
separados:
- services/productoService.js
- services/categoriaService.js
Los servicios se encargan de trabajar con los modelos de Sequelize para
consultar, crear, actualizar o eliminar registros.

Esta separación permite mantener la lógica de acceso a datos fuera de
los controladores.
Paso 7. Crear los controladores
Se desarrollaron:
- controllers/productoController.js
- controllers/categoriaController.js
Los controladores gestionan las solicitudes recibidas, utilizan los
servicios correspondientes y responden con los datos o los mensajes de
error adecuados.

Por ejemplo, cuando el frontend solicita los productos, la ruta dirige
la solicitud al controlador, el controlador consulta el servicio y
finalmente devuelve la respuesta en formato JSON.
Paso 8. Configurar las rutas
Se crearon:
- routes/productoRoutes.js
- routes/categoriaRoutes.js
Las rutas conectan los métodos HTTP con las funciones de los
controladores.

En index.js se montaron bajo los prefijos:
- /api/productos
- /api/categorias
De esta manera, el frontend puede comunicarse con los recursos de
productos y categorías a través de la API.
Paso 9. Implementar middleware de validación
Se crearon archivos de validación para los datos de productos y
categorías:
- middleware/validarProductos.js
- middleware/validarCategorias.js
Las validaciones comprueban que los datos necesarios estén presentes y
sean adecuados antes de ejecutar las operaciones correspondientes.

Por ejemplo, para un producto se controlan datos como el nombre, el
precio y la descripción. Para una categoría se controla el nombre y la
descripción.
Paso 10. Cargar datos iniciales
Se utilizaron scripts de seed para incorporar productos de ejemplo a la
base de datos.

Esto permitió disponer de productos para probar la API y mostrar
información en el frontend sin tener que cargar cada registro
manualmente.

Al ejecutar nuevamente un seed, hay que tener en cuenta las
restricciones de unicidad y evitar duplicar registros.
Paso 11. Configurar las imágenes locales
Se guardaron las imágenes de los productos dentro de public/imagenes/.

En index.js se configuró Express para publicar esa carpeta:
app.use(
  "/imagenes",
  express.static(path.join(process.cwd(), "public", "imagen"))
);
La ruta pública permite acceder a una imagen, por ejemplo:
http://localhost:3000/imagenes/lenovo.png
En la base de datos se guardan rutas como /imagenes/lenovo.png. El
frontend React puede utilizarlas para mostrar las imágenes de los
productos.

Importante: el nombre de la carpeta indicado en express.static
debe coincidir exactamente con la carpeta real. Si el proyecto utiliza
public/imagenes, la ruta debe apuntar a public/imagenes.
Paso 12. Configurar el servidor Express
En index.js se configuró:
- La carga de variables de entorno.
- La creación de la aplicación Express.
- El middleware express.json() para recibir datos JSON.
- CORS para permitir el origen local del frontend
  (http://localhost:5173).
- La publicación de imágenes estáticas.
- El registro de las rutas de productos y categorías.
- La sincronización de los modelos con la base de datos mediante
  sequelize.sync().
Se utilizó force: false para evitar que la sincronización elimine y
vuelva a crear las tablas.
5. Cómo instalar y ejecutar el proyecto
Requisitos previos
- Node.js y npm instalados.
- MySQL instalado y en ejecución.
- Una base de datos creada en MySQL.
- Git (opcional, para clonar el repositorio).
Instalación
Clonar el repositorio:
git clone URL_DEL_REPOSITORIO
Ingresar a la carpeta:
cd proyecto2
Instalar las dependencias:
npm install
Crear el archivo .env con los datos de conexión a MySQL.

Ejecutar el servidor:
npm run dev
Si la configuración es correcta, en la terminal se deberían mostrar
mensajes similares a:
Conexion exitosa
Tablas sincronizadas
servidor corriendo en http://localhost:3000
6. Endpoints principales
La API utiliza los siguientes recursos principales:

  Recurso      Prefijo
  Productos    /api/productos
Categorías   /api/categorias

Las operaciones CRUD se organizan mediante los métodos HTTP habituales:
- GET: consultar registros.
- POST: crear registros.
- PUT o PATCH: actualizar registros, según la ruta implementada.
- DELETE: eliminar registros.
Las rutas concretas y los parámetros disponibles deben consultarse en
routes/productoRoutes.js y routes/categoriaRoutes.js.
7. Diferencia entre utilizar Sequelize y SQL directo
Una característica importante de este proyecto es el uso de Sequelize
como ORM.

Con SQL directo, el desarrollador escribe consultas como:
SELECT * FROM productos;
Con Sequelize, se trabaja a través de los modelos:
const productos = await Producto.findAll();
Sequelize permite:
- Definir modelos y sus campos en JavaScript.
- Relacionar tablas mediante asociaciones.
- Realizar consultas y operaciones CRUD usando métodos del ORM.
- Mantener organizada la interacción entre la aplicación y MySQL.
Aunque Sequelize facilita el trabajo con la base de datos, es importante
comprender las tablas, las relaciones y las consultas que se ejecutan.
8. Integración con el frontend
Este backend se desarrolló para conectarse con un frontend realizado en
React y Vite.

Durante el desarrollo local:
- Backend: http://localhost:3000
- Frontend: http://localhost:5173
El frontend consume los endpoints de la API para obtener los productos y
las categorías. También utiliza las rutas públicas del backend para
mostrar las imágenes guardadas localmente.
9. Aprendizajes del proyecto
Con este proyecto practiqué y trabajé en:
- Desarrollo de una API REST con Node.js y Express.
- Conexión de una aplicación con MySQL.
- Uso de Sequelize como ORM.
- Creación de modelos y asociaciones entre tablas.
- Separación de responsabilidades mediante Services, Controllers y
  Routes.
- Validación de datos con middleware.
- Carga de datos iniciales mediante seeders.
- Manejo de imágenes estáticas con Express.
- Configuración de CORS para conectar frontend y backend.
- Organización y mantenimiento de un proyecto backend.
10. Posibles mejoras futuras
Como siguientes etapas se pueden incorporar:
- Autenticación y autorización de usuarios.
- Roles y permisos de administración.
- Paginación, filtros y búsqueda de productos.
- Manejo centralizado de errores.
- Pruebas automatizadas.
- Documentación de la API con Swagger.
- Despliegue del backend y la base de datos en un entorno de
  producción.
Proyecto: Backend de e-commerce de tecnología
Tecnologías principales: Node.js · Express · Sequelize · MySQL
Tipo de proyecto: API REST
