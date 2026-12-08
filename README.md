# API REST Biblioteca

API REST desarrollada con Node.js, Express y Sequelize para gestionar autores y libros relacionados.

## Requisitos

- Node.js
- MySQL
- npm

## Configuracion

1. Instalar dependencias:

   ```bash
   npm install
   ```

2. Crear una base de datos MySQL llamada `biblioteca`.

3. Copiar `.env.example` a `.env` y completar las credenciales locales.

4. Ejecutar:

   ```bash
   npm start
   ```

La API queda disponible en `http://localhost:3000`.

## Relacion

Un autor puede tener muchos libros. Cada libro tiene una clave foranea `authorId` asociada a un autor.

## Endpoints

### Autores

| Metodo | Ruta | Descripcion |
|---|---|---|
| GET | `/api/authors` | Lista autores y sus libros |
| GET | `/api/authors/:id` | Consulta un autor |
| POST | `/api/authors` | Crea un autor |
| PUT/PATCH | `/api/authors/:id` | Actualiza un autor |
| DELETE | `/api/authors/:id` | Elimina un autor y sus libros |

Ejemplo POST:

```json
{
  "name": "Gabriel Garcia Marquez",
  "nationality": "Colombiana",
  "birthYear": 1927
}
```

### Libros

| Metodo | Ruta | Descripcion |
|---|---|---|
| GET | `/api/books` | Lista libros y su autor |
| GET | `/api/books/:id` | Consulta un libro |
| POST | `/api/books` | Crea un libro |
| PUT/PATCH | `/api/books/:id` | Actualiza un libro |
| DELETE | `/api/books/:id` | Elimina un libro |

Ejemplo POST:

```json
{
  "title": "Cien anos de soledad",
  "isbn": "978-0307474728",
  "publicationYear": 1967,
  "authorId": 1
}
```
