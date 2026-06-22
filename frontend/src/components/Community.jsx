import { useState, useEffect } from 'react';
import { Users, User as UserIcon } from 'lucide-react';
import AnimeList from './AnimeList';

function Community({ currentUser }) {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userAnimes, setUserAnimes] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/users');
        const data = await res.json();
        setUsers(data.filter(u => u.id !== currentUser.id));
      } catch (err) {
        console.error(err);
      }
    };
    fetchUsers();
  }, [currentUser]);

  const viewUser = async (user) => {
    try {
      const res = await fetch(`http://localhost:3000/api/animes?userId=${user.id}`);
      const data = await res.json();
      setUserAnimes(data);
      setSelectedUser(user);
    } catch (err) {
      console.error(err);
    }
  };

  if (selectedUser) {
    return (
      <div className="animate-in fade-enter">
        <button className="btn mb-6" onClick={() => setSelectedUser(null)}>
          Volver a Comunidad
        </button>
        <h2 className="page-title text-[28px]">
          Lista de <span className="text-[var(--primary)]">{selectedUser.username}</span>
        </h2>
        
        {userAnimes.length === 0 ? (
          <p className="text-white/60">Este usuario aún no tiene animes en su lista.</p>
        ) : (
          <AnimeList 
            animes={userAnimes} 
            readonly={true}
          />
        )}
      </div>
    );
  }

  return (
    <div className="animate-in fade-enter">
      <h1 className="page-title flex items-center gap-4">
        <Users size={32} color="var(--primary)" /> Comunidad
      </h1>
      <p className="text-white/70 mb-8 text-lg">
        Descubre qué están viendo otros usuarios de NYX.
      </p>

      {users.length === 0 ? (
        <div className="glass-panel p-10 text-center">
          Aún no hay otros usuarios registrados en el servidor.
        </div>
      ) : (
        <div className="grid">
          {users.map(user => (
            <div key={user.id} className="glass-panel p-6 flex items-center gap-4 cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/5" onClick={() => viewUser(user)}>
              <div className="w-[50px] h-[50px] rounded-full bg-white/10 flex items-center justify-center">
                <UserIcon size={24} color="var(--primary)" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">{user.username}</h3>
                <p className="text-sm text-white/50">Ver perfil</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Community;
