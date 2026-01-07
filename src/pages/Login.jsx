
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const { user, login, register } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');

  
    useEffect(() => {
    if (user) navigate('/');
    }, [user, navigate]);


const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError('');
      isRegister
        ? await register(email, password)
        : await login(email, password);

      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };



  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">
          {isRegister ? 'Create Account' : 'Login'}
        </h1>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        <form onSubmit={handleSubmit}>
            <input
            type="email"
            placeholder="Email"
            className="border p-3 w-full rounded mb-3"
            value={email}
            onChange={e => setEmail(e.target.value)}
            />

            <input
            type="password"
            placeholder="Password"
            className="border p-3 w-full rounded mb-4"
            value={password}
            onChange={e => setPassword(e.target.value)}
            />

            <button
            type='submit'
            className="w-full bg-pink-600 text-white py-3 rounded-xl font-bold"
            >
            {isRegister ? 'Register' : 'Login'}
            </button>
        </form>

        <p
          className="text-sm text-center mt-4 text-pink-600 cursor-pointer"
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister
            ? 'Already have an account? Login'
            : 'No account yet? Register'}
        </p>
      </div>
    </div>
  );
}
