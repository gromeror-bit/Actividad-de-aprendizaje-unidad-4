import { Appointment } from '../domain/models/Appointment';
import { AppointmentRepositoryPort } from '../ports/outbound/AppointmentRepositoryPort';

export class BookAppointmentService {
    constructor(private readonly appointmentRepository: AppointmentRepositoryPort) {}

    async execute(patientId: string, doctorId: string, dateTime: Date): Promise<Appointment> {
        // 1. Validamos usando el método existente de tu puerto
        const isOcupado = await this.appointmentRepository.hasConflict(doctorId, dateTime);
        
        if (isOcupado) {
            throw new Error("El médico ya tiene una cita programada para esta fecha y hora.");
        }

        // 2. Si no hay conflicto, procedemos normalmente
        const appointmentId = Math.random().toString(36).substring(2, 9);
        const newAppointment = new Appointment(patientId, doctorId, dateTime, appointmentId);

        return await this.appointmentRepository.save(newAppointment);
    }
}