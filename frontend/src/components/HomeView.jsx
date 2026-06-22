import { useState, useEffect } from 'react';
import { PlayCircle, Star, TrendingUp, Search } from 'lucide-react';

function HomeView({ setView, animes }) {
  const [backgroundAnimes, setBackgroundAnimes] = useState([]);
  const viendo = animes.filter(a => a.status === 'viendo');

  useEffect(() => {
    const fetchTop = async () => {
      try {
        const res = await fetch('https://api.jikan.moe/v4/top/anime?limit=10');
        if (res.ok) {
          const data = await res.json();
          setBackgroundAnimes(data.data);
        }
      } catch (err) {
        console.error('Error fetching top animes:', err);
      }
    };
    fetchTop();
  }, []);

  return (
    <>
      <div className="home-layout animate-in fade-enter">

      <div className="pt-[8vh] pb-10">
        <div className="max-w-[800px]">
          <h1 className="text-[72px] font-extrabold mb-4 drop-shadow-[0_4px_30px_rgba(0,0,0,1)] leading-[1.1]">
            Explora el universo <br/><span className="text-[var(--primary)]">NYX</span>
          </h1>
          <p className="text-2xl text-white/90 mb-10 drop-shadow-[0_2px_10px_rgba(0,0,0,1)]">
            Descubre, califica y organiza todo el anime que amas en una experiencia premium definitiva.
          </p>
          
          <div className="flex gap-4">
            <button className="btn btn-primary px-8 py-4 text-lg" onClick={() => setView('search')}>
              <Search size={20} /> Explorar Catálogo
            </button>
            <button className="btn px-8 py-4 text-lg bg-white/10 backdrop-blur-md" onClick={() => setView('watchlist')}>
              Ver Mi Lista
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-8 mt-10">
        <div className="glass-panel p-8 bg-[#14141499]">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#0A84FF33] p-3 rounded-2xl text-[var(--primary)]">
              <PlayCircle size={28} />
            </div>
            <h2 className="text-2xl">Continuar Viendo</h2>
          </div>
          {viendo.length > 0 ? (
            <div className="flex flex-col gap-4">
              {viendo.slice(0, 3).map(anime => (
                <div key={anime.id} className="flex gap-4 items-center bg-black/30 p-3 rounded-2xl border border-white/5">
                  <img src={anime.imageUrl} alt={anime.title} className="w-[60px] h-[60px] rounded-xl object-cover" />
                  <div className="flex-1">
                    <h4 className="text-base font-semibold">{anime.title}</h4>
                    <span className="text-xs text-[var(--primary)]">Viendo actualmente</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-white/50">No estás viendo ningún anime ahora mismo. ¡Busca uno nuevo!</p>
          )}
        </div>

        <div className="glass-panel p-8 bg-[#14141499]">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#FF9F0A33] p-3 rounded-2xl text-[var(--warning)]">
              <Star size={28} />
            </div>
            <h2 className="text-2xl">Por qué usar NYX</h2>
          </div>
          <ul className="list-none flex flex-col gap-5">
            <li className="flex gap-3">
              <TrendingUp color="var(--primary)" />
              <span className="text-white/80">Sincronizado con <strong>Jikan API</strong> para acceder a toda la base de datos de MyAnimeList.</span>
            </li>
            <li className="flex gap-3">
              <Star color="var(--warning)" />
              <span className="text-white/80">Califica y lleva un registro detallado de todo lo que has visto.</span>
            </li>
            <li className="flex gap-3">
              <PlayCircle color="var(--success)" />
              <span className="text-white/80">Interfaz premium fluida y sin distracciones.</span>
            </li>
          </ul>
        </div>
      </div>
      </div>
    </>
  );
}

export default HomeView;
