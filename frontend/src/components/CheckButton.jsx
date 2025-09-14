import axios from '../api/axios';

export default function CheckButton({ type, onDone }) {
  const handle = async () => {
    try {
      await axios.post(`/records/${type}`);
      alert(type === 'in' ? 'Entrada registrada' : 'Salida registrada');
      onDone();
    } catch (err) {
      alert(err.response?.data?.msg || 'Error');
    }
  };

  const green = type === 'in';
  return (
    <button onClick={handle}
      className={`w-full h-40 rounded-xl text-white text-3xl font-bold shadow-lg
        ${green ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'}`}>
      {green ? 'ENTRADA' : 'SALIDA'}
    </button>
  );
}