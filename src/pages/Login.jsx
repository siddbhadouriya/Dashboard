import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

const Login = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(username, password);
    if(!success) setError('Invalid password');
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-900">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-80 space-y-4">
        <h2 className="text-xl font-bold text-center">Login</h2>
        <input type="text" placeholder="Username" className="border p-2 w-full rounded" value={username} onChange={e => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" className="border p-2 w-full rounded" value={password} onChange={e => setPassword(e.target.value)} />
        {error && <div className="text-red-500 text-sm">{error}</div>}
        <button type="submit" className="bg-blue-500 text-white w-full p-2 rounded hover:bg-blue-600">Login</button>
      </form>
    </div>
  );
};

export default Login;
