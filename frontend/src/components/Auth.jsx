import { useState } from 'react';
import { Tv } from 'lucide-react';

function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const endpoint = isLogin ? '/api/login' : '/api/register';
    
    try {
      const res = await fetch(`http://localhost:3000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error de autenticación');
      
      onLogin(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="glass-panel animate-in p-10 w-full max-w-[400px] flex flex-col gap-6">
        <div className="text-center">
          <Tv size={48} color="var(--primary)" className="drop-shadow-[0_0_10px_rgba(10,132,255,0.6)] mb-4 inline-block" />
          <h2 className="text-[28px] font-extrabold">Bienvenido a NYX</h2>
          <p className="text-white/60 mt-2">
            {isLogin ? 'Ingresa a tu cuenta para continuar' : 'Crea una cuenta para empezar'}
          </p>
        </div>

        {error && <div className="text-[var(--danger)] bg-[#FF453A1A] p-3 rounded-lg border border-[#FF453A4D] text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block mb-2 text-sm text-white/80">Usuario</label>
            <input 
              type="text" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              required 
              placeholder="Ej: otaku_pro"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm text-white/80">Contraseña</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              placeholder="••••••••"
            />
          </div>
          
          <button type="submit" className="btn btn-primary w-full justify-center mt-2 p-[14px]">
            {isLogin ? 'Iniciar Sesión' : 'Registrarse'}
          </button>
        </form>

        <div className="text-center mt-2">
          <button onClick={() => setIsLogin(!isLogin)} className="bg-transparent border-none text-[var(--primary)] cursor-pointer text-sm hover:underline">
            {isLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Auth;
