import { useState } from 'react';

export default function App() {
  const [patientId, setPatientId] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage('');
    setIsError(false);

    try {
      const response = await fetch('http://localhost:3000/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ patientId, doctorId, dateTime: new Date(dateTime).toISOString() }),
      });

      const resData = await response.json();

      if (resData.success) {
        setIsError(false);
        setStatusMessage(`¡Cita agendada con éxito! ID: ${resData.data?.id}`);
        setPatientId(''); setDoctorId(''); setDateTime('');
      } else {
        setIsError(true);
        setStatusMessage(resData.message || 'Error al agendar la cita.');
      }
    } catch (error) {
      setIsError(true);
      setStatusMessage('No se pudo conectar con el servidor backend.');
    }
  };

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', color: '#000', backgroundColor: '#fff' }}>
      <h2 style={{ textAlign: 'center' }}>Gestión de Citas Médicas</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input type="text" placeholder="ID Paciente" value={patientId} onChange={e => setPatientId(e.target.value)} required style={{ padding: '8px', color: '#000', backgroundColor: '#fff' }} />
        <input type="text" placeholder="ID Médico" value={doctorId} onChange={e => setDoctorId(e.target.value)} required style={{ padding: '8px', color: '#000', backgroundColor: '#fff' }} />
        <input type="datetime-local" value={dateTime} onChange={e => setDateTime(e.target.value)} required style={{ padding: '8px', color: '#000', backgroundColor: '#fff' }} />
        <button type="submit" style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}>Agendar Cita</button>
      </form>
      {statusMessage && (
        <div style={{ marginTop: '20px', padding: '10px', textAlign: 'center', backgroundColor: isError ? '#f8d7da' : '#d4edda', color: isError ? '#721c24' : '#155724' }}>
          {statusMessage}
        </div>
      )}
    </div>
  );
}