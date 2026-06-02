export class Appointment {
    public readonly id?: string;
    public readonly patientId: string;
    public readonly doctorId: string;
    public readonly dateTime: Date;

    constructor(patientId: string, doctorId: string, dateTime: Date, id?: string) {
        this.id = id;
        this.patientId = patientId;
        this.doctorId = doctorId;
        this.dateTime = dateTime;
    }
}