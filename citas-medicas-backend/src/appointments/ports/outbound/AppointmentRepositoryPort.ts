import { Appointment } from '../../domain/models/Appointment';
import { AppointmentRepositoryPort } from '../../ports/outbound/AppointmentRepositoryPort';

export class InMemoryAppointmentRepository implements AppointmentRepositoryPort {
    private appointments: Appointment[] = [];

    async save(appointment: Appointment): Promise<Appointment> {
        this.appointments.push(appointment);
        return appointment;
    }

    async findById(id: string): Promise<Appointment | null> {
        const found = this.appointments.find(app => app.id === id);
        return found || null;
    }

    async hasConflict(doctorId: string, dateTime: Date): Promise<boolean> {
        // Comparamos el médico y los milisegundos exactos de la fecha/hora
        const conflict = this.appointments.some(
            app => app.doctorId === doctorId && app.dateTime.getTime() === dateTime.getTime()
        );
        return conflict;
    }
}