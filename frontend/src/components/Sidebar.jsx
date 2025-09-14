import { NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="w-64 bg-gray-800 text-white flex flex-col">
      <div className="p-4 text-xl font-bold">CaféControl</div>
      <nav className="flex-1 px-2">
        <NavLink to="/dashboard" className={({ isActive }) => `block py-2 px-3 rounded mb-1 ${isActive ? 'bg-gray-700' : 'hover:bg-gray-700'}`}>
          Dashboard
        </NavLink>
        {user?.role === 'admin' && (
          <>
            <NavLink to="/admin" className={({ isActive }) => `block py-2 px-3 rounded mb-1 ${isActive ? 'bg-gray-700' : 'hover:bg-gray-700'}`}>
              Administrar
            </NavLink>
            <NavLink to="/reports" className={({ isActive }) => `block py-2 px-3 rounded mb-1 ${isActive ? 'bg-gray-700' : 'hover:bg-gray-700'}`}>
              Reportes
            </NavLink>
          </>
        )}
      </nav>
      <div className="p-4 border-t border-gray-700">
        <p className="text-sm mb-2">Hola, {user?.fullName}</p>
        <button onClick={logout} className="w-full bg-red-600 hover:bg-red-700 py-2 rounded">Cerrar sesión</button>
      </div>
    </aside>
  );
}