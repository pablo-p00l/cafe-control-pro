import { useEffect, useState } from 'react';
import axios from '../api/axios';

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ fullName: '', email: '', password: '', role: 'employee', shiftId: 1 });

  const load = async () => {
    const { data } = await axios.get('/users');
    setUsers(data);
  };

  useEffect(() => { load(); }, []);

  const handleNew = async e => {
    e.preventDefault();
    await axios.post('/users', form);
    setForm({ fullName: '', email: '', password: '', role: 'employee', shiftId: 1 });
    load();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Administrar usuarios</h1>
      <form onSubmit={handleNew} className="bg-white p-4 rounded shadow mb-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <input className="border px-3 py-2 rounded" placeholder="Nombre completo" required value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} />
        <input className="border px-3 py-2 rounded" placeholder="Email" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input className="border px-3 py-2 rounded" placeholder="Contraseña" type="password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        <select className="border px-3 py-2 rounded" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
          <option value="employee">Empleado</option>
          <option value="admin">Admin</option>
        </select>
        <input className="border px-3 py-2 rounded" placeholder="Shift ID" type="number" min="1" value={form.shiftId} onChange={e => setForm({ ...form, shiftId: +e.target.value })} />
        <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Crear</button>
      </form>
      <div className="bg-white rounded shadow overflow-auto">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr><th className="px-4 py-2 text-left">Nombre</th><th className="px-4 py-2 text-left">Email</th><th className="px-4 py-2 text-left">Rol</th><th className="px-4 py-2 text-left">Turno</th></tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} className="border-t">
                <td className="px-4 py-2">{u.fullName}</td><td className="px-4 py-2">{u.email}</td><td className="px-4 py-2">{u.role}</td><td className="px-4 py-2">{u.shiftId}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}