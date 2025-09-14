import { useEffect, useState } from 'react';

export default function Clock() {
  const [t, setT] = useState(new Date());
  useEffect(() => { const i = setInterval(() => setT(new Date()), 1000); return () => clearInterval(i); }, []);
  return <div className="text-2xl font-mono">{t.toLocaleTimeString()}</div>;
}