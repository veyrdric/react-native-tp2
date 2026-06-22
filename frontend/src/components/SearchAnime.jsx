import { useState } from 'react';
import { Search, PlusCircle, Check } from 'lucide-react';

function SearchAnime({ onAddToList, currentList }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchJikan = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`https://api.jikan.moe/v4/anime?q=${query}&limit=12`);
      if (!res.ok) throw new Error('Error al buscar en Jikan API');
      const data = await res.json();
      setResults(data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in">
      <h1 className="page-title">Explorar Animes</h1>
      
      <form onSubmit={searchJikan} className="glass-panel p-6 mb-8 flex gap-4">
        <div className="relative flex-1">
          <Search size={20} className="absolute left-4 top-4 text-white/50" />
          <input 
            type="text" 
            placeholder="Buscar en la base de datos de Jikan (ej. Naruto, Bleach...)" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-12 text-base w-full"
          />
        </div>
        <button type="submit" className="btn btn-primary px-8">
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      {error && <div className="glass-panel p-4 text-[var(--danger)] mb-6">{error}</div>}

      <div className="grid">
        {results.map(anime => {
          const alreadyInList = currentList.find(a => a.title === anime.title);

          return (
            <div key={anime.mal_id} className="glass-panel anime-card">
              <div className="anime-image-container">
                <img 
                  src={anime.images?.webp?.large_image_url || anime.images?.jpg?.image_url} 
                  alt={anime.title} 
                  className="anime-image"
                />
                <div className="anime-content">
                  <h3 className="anime-title" title={anime.title}>{anime.title}</h3>
                  <div className="flex justify-between items-end mt-4">
                    <span className="text-xs bg-black/60 px-2 py-1 rounded-xl backdrop-blur-sm">
                      ⭐ {anime.score || 'N/A'}
                    </span>
                    
                    {alreadyInList ? (
                      <button className="btn bg-[#32D74B33] text-[var(--success)] border-[#32D74B66]" disabled>
                        <Check size={16} /> En lista
                      </button>
                    ) : (
                      <button 
                        className="btn btn-primary" 
                        onClick={() => onAddToList({
                          title: anime.title,
                          status: 'pendiente',
                          rating: 0,
                          imageUrl: anime.images?.webp?.large_image_url || anime.images?.jpg?.image_url,
                          description: anime.synopsis ? anime.synopsis.substring(0, 100) + '...' : ''
                        })}
                      >
                        <PlusCircle size={16} /> Agregar
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SearchAnime;
