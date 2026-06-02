import express from 'express';
import cors from 'cors';
// Importamos correctamente el enrutador que creamos
import { appointmentRouter } from './appointments/adapters/inbound/appointmentRouter';

const app = express();

app.use(cors()); // Permite que tu frontend de React se conecte sin bloqueos de seguridad
app.use(express.json()); // Permite leer los datos JSON que envíe el formulario

// Enlazamos las rutas a la API
app.use('/api', appointmentRouter);

app.listen(3000, () => {
    console.log('Servidor de Citas Médicas corriendo en http://localhost:3000');
});