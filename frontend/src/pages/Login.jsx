import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import axios from '../api/axios';

export default function Login() {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });

  const handle = async e => {
    e.preventDefault();
    try {
      const { data } = await axios.post('/auth/login', form);
      login(data.user, data.token);
    } catch (err) {
      alert(err.response?.data?.msg || 'Error');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handle} className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl mb-4">Iniciar sesión</h2>
        <input className="w-full mb-3 px-3 py-2 border rounded" placeholder="Email" type="email" required
          onChange={e => setForm({ ...form, email: e.target.value })} />
        <input className="w-full mb-3 px-3 py-2 border rounded" placeholder="Contraseña" type="password" required
          onChange={e => setForm({ ...form, password: e.target.value })} />
        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Entrar</button>
      </form>
    </div>
  );
}