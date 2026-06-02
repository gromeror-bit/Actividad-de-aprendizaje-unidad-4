import { Router } from 'express';
import { BookAppointmentService } from '../../application/BookAppointmentService';
import { InMemoryAppointmentRepository } from '../outbound/InMemoryAppointmentRepository';

const appointmentRouter = Router();

// Inyección de dependencias directa (Conectamos el repositorio con el servicio)
const appointmentRepository = new InMemoryAppointmentRepository();
const bookAppointmentService = new BookAppointmentService(appointmentRepository);

// Definimos la lógica de la API directamente aquí adentro sin llamar a ningún otro controlador externo
appointmentRouter.post('/appointments', async (req, res) => {
    try {
        const { patientId, doctorId, dateTime } = req.body;

        const appointment = await bookAppointmentService.execute(
            patientId,
            doctorId,
            new Date(dateTime)
        );

        // Si todo sale bien, devolvemos éxito
        res.status(201).json({ success: true, data: appointment });
    } catch (error: any) {
        // Si hay un cruce de horarios, atrapamos el error aquí
        res.status(400).json({ success: false, message: error.message });
    }
});

export { appointmentRouter };