import { Appointment } from '../../domain/models/Appointment';

export interface BookAppointmentUseCase {
  execute(patientId: string, doctorId: string, dateTime: Date): Promise<Appointment>;
}