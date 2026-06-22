import { useState, useEffect } from 'react';
import { Tv, List, Search as SearchIcon, User, Home, Users, LogOut } from 'lucide-react';
import AnimeList from './components/AnimeList';
import Profile from './components/Profile';
import SearchAnime from './components/SearchAnime';
import HomeView from './components/HomeView';
import Auth from './components/Auth';
import Community from './components/Community';
import { useAnimeContext } from './context/AnimeContext';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState('home'); // 'home', 'watchlist', 'search', 'profile', 'community'

  const {
    animes,
    loading,
    error,
    fetchAnimes,
    addOrUpdateAnime,
    deleteAnime,
    clearAnimes
  } = useAnimeContext();

  useEffect(() => {
    if (currentUser) {
      fetchAnimes(currentUser.id);
    }
  }, [currentUser]);

  const handleLogout = () => {
    setCurrentUser(null);
    clearAnimes();
    setView('home');
  };

  if (!currentUser) {
    return <Auth onLogin={setCurrentUser} />;
  }

  const renderView = () => {
    switch (view) {
      case 'home':
        return <HomeView setView={setView} animes={animes} />;
      case 'watchlist':
        return (
          <div className="animate-in fade-enter">
            <h1 className="page-title">Mi Lista</h1>
            {error && <div className="glass-panel p-4 text-[var(--danger)] mb-6">{error}</div>}
            {loading ? (
              <p>Cargando tu lista de animes...</p>
            ) : (
              <AnimeList 
                animes={animes} 
                onDelete={deleteAnime}
                onRate={(id, rating) => addOrUpdateAnime({ ...animes.find(a => a.id === id), rating }, currentUser.id)}
                onChangeStatus={(id, status) => addOrUpdateAnime({ ...animes.find(a => a.id === id), status }, currentUser.id)}
              />
            )}
          </div>
        );
      case 'search':
        return <SearchAnime onAddToList={(anime) => addOrUpdateAnime(anime, currentUser.id)} currentList={animes} />;
      case 'profile':
        return <Profile animes={animes} currentUser={currentUser} />;
      case 'community':
        return <Community currentUser={currentUser} />;
      default:
        return <HomeView setView={setView} animes={animes} />;
    }
  };

  return (
    <>
      <nav className="navbar">
        <h2 className="flex items-center gap-3 text-2xl font-extrabold tracking-tight uppercase">
          <Tv size={28} color="var(--primary)" className="drop-shadow-[0_0_10px_rgba(10,132,255,0.8)]" /> 
          NYX
        </h2>
        <div className="nav-links glass-panel flex items-center">
          <span className={`nav-link ${view === 'home' ? 'active' : ''}`} onClick={() => setView('home')}>
            <Home size={18} className="inline -mb-1 mr-1.5"/> Inicio
          </span>
          <span className={`nav-link ${view === 'watchlist' ? 'active' : ''}`} onClick={() => setView('watchlist')}>
            <List size={18} className="inline -mb-1 mr-1.5"/> Mi Lista
          </span>
          <span className={`nav-link ${view === 'search' ? 'active' : ''}`} onClick={() => setView('search')}>
            <SearchIcon size={18} className="inline -mb-1 mr-1.5"/> Buscar
          </span>
          <span className={`nav-link ${view === 'community' ? 'active' : ''}`} onClick={() => setView('community')}>
            <Users size={18} className="inline -mb-1 mr-1.5"/> Comunidad
          </span>
          <span className={`nav-link ${view === 'profile' ? 'active' : ''}`} onClick={() => setView('profile')}>
            <User size={18} className="inline -mb-1 mr-1.5"/> Perfil
          </span>
          <div className="w-[1px] h-5 bg-white/20 mx-2"></div>
          <span className="nav-link text-[var(--danger)]" onClick={handleLogout} title="Cerrar sesión">
            <LogOut size={18} className="inline -mb-1"/>
          </span>
        </div>
      </nav>

      <main className="container">
        {renderView()}
      </main>
    </>
  );
}

export default App;
