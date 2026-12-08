
import express from 'express';
import cors from "cors";
import { PORT } from './config/config.js';
import { sequelize } from "./db/conexion.js";
import "./models/associations.js";
import { authorRouter } from "./router/AuthorRouter.js";
import { bookRouter } from "./router/BookRouter.js";

const _PORT = PORT || 3000;
const app = express();
app.use(express.json());
app.use(cors());

app.use('/api/authors', authorRouter);
app.use('/api/books', bookRouter);

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'API Biblioteca',
        endpoints: ['/api/authors', '/api/books'],
    });
});

app.use((req, res) => {
    res.status(404).json({ message: 'Ruta no encontrada' });
});


const main = async () => {
    try {
        await sequelize.authenticate();
        console.log('Base de datos conectada.');
        await sequelize.sync();
        app.listen(_PORT, () => {
            console.log(`Servidor corriendo en el puerto => ${_PORT}`);
        });
    } catch (error) {
        console.log(`Error ${error}`);
    }
}
main();

