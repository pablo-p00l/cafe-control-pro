import { useEffect, useState } from 'react';
import axios from '../api/axios';
import Clock from '../components/Clock';
import CheckButton from '../components/CheckButton';

export default function Dashboard() {
  const [rec, setRec] = useState(null);

  const fetchToday = async () => {
    const { data } = await axios.get('/records/today');
    setRec(data);
  };

  useEffect(() => { fetchToday(); }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <Clock />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <CheckButton type="in" onDone={fetchToday} />
        <CheckButton type="out" onDone={fetchToday} />
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl mb-2">Mi día de hoy</h2>
        <p>Entrada: <span className="font-semibold">{rec?.checkIn || '--'}</span></p>
        <p>Salida: <span className="font-semibold">{rec?.checkOut || '--'}</span></p>
      </div>
    </div>
  );
}