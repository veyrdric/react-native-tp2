import { useMemo } from 'react';
import { User, PlayCircle, CheckCircle, Clock, Star } from 'lucide-react';

function Profile({ animes, currentUser }) {
  const viendo = useMemo(() => animes.filter(a => a.status === 'viendo'), [animes]);
  const terminados = useMemo(() => animes.filter(a => a.status === 'terminado'), [animes]);
  const pendientes = useMemo(() => animes.filter(a => a.status === 'pendiente'), [animes]);
  const calificados = useMemo(() => animes.filter(a => a.rating > 0), [animes]);

  const averageRating = useMemo(() => calificados.length > 0 
    ? (calificados.reduce((acc, curr) => acc + curr.rating, 0) / calificados.length).toFixed(1) 
    : 0, [calificados]);

  // Tomamos una imagen de fondo de un anime con alta calificación, o null
  const bgImage = useMemo(() => calificados.length > 0 
    ? calificados.reduce((prev, current) => (prev.rating > current.rating) ? prev : current).imageUrl
    : null, [calificados]);

  return (
    <div className="profile-hero-layout animate-in fade-enter" style={{ backgroundImage: bgImage ? `url('${bgImage}')` : 'none' }}>
      <div className="profile-overlay">
        <div className="profile-container">
          {/* Información a la izquierda */}
          <div className="profile-info-full">
            <div className="flex items-center gap-5 mb-8">
              <div className="w-[100px] h-[100px] rounded-[50px] bg-[var(--primary)] flex items-center justify-center text-white shadow-[var(--primary-glow)]">
                <User size={50} />
              </div>
              <div>
                <h1 className="page-title text-[40px] mb-2 drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                  {currentUser?.username || 'Otaku Experto'}
                </h1>
                <p className="text-white/80 font-medium text-lg drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">Miembro de NYX</p>
              </div>
            </div>

            <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-8">
              <div className="glass-panel p-8 flex flex-col gap-5 bg-black/40 backdrop-blur-[50px] backdrop-saturate-200">
                <h3 className="text-[22px] border-b border-white/10 pb-4 font-semibold drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                  Estadísticas
                </h3>
                
                <div className="flex items-center justify-between text-lg">
                  <span className="flex items-center gap-3 text-white/90 drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]">
                    <PlayCircle size={24} color="var(--primary)" className="drop-shadow-[0_0_8px_rgba(10,132,255,0.5)]" /> Viendo
                  </span>
                  <span className="font-bold text-[20px] drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]">{viendo.length}</span>
                </div>

                <div className="flex items-center justify-between text-lg">
                  <span className="flex items-center gap-3 text-white/90 drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]">
                    <CheckCircle size={24} color="var(--success)" className="drop-shadow-[0_0_8px_rgba(50,215,75,0.5)]" /> Terminados
                  </span>
                  <span className="font-bold text-[20px] drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]">{terminados.length}</span>
                </div>

                <div className="flex items-center justify-between text-lg">
                  <span className="flex items-center gap-3 text-white/90 drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]">
                    <Clock size={24} color="var(--warning)" className="drop-shadow-[0_0_8px_rgba(255,159,10,0.5)]" /> Pendientes
                  </span>
                  <span className="font-bold text-[20px] drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]">{pendientes.length}</span>
                </div>

                <div className="flex items-center justify-between text-lg">
                  <span className="flex items-center gap-3 text-white/90 drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]">
                    <Star size={24} color="#FF9F0A" className="drop-shadow-[0_0_8px_rgba(255,159,10,0.5)]" /> Promedio
                  </span>
                  <span className="font-bold text-[20px] drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]">{averageRating} / 10</span>
                </div>
              </div>

              <div className="glass-panel p-8 bg-black/40 backdrop-blur-[50px] backdrop-saturate-200">
                <h3 className="text-[22px] mb-6 font-semibold drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">Actividad Reciente</h3>
                {animes.length > 0 ? (
                  <ul className="list-none flex flex-col gap-4">
                    {animes.slice(-3).reverse().map(anime => (
                      <li key={anime.id} className="flex gap-4 items-center bg-black/30 p-4 rounded-2xl border border-white/5">
                        <img src={anime.imageUrl} alt={anime.title} className="w-[60px] h-[60px] rounded-xl object-cover shadow-[0_4px_10px_rgba(0,0,0,0.3)]" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1541562232579-512a21360020?auto=format&fit=crop&q=80'; }} />
                        <div>
                          <div className="font-semibold text-base drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]">{anime.title}</div>
                          <div className="text-sm text-[var(--primary)] mt-1 drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]">Añadido a {anime.status}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-white/70 text-base drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]">No hay actividad reciente.</p>
                )}
              </div>
            </div>
          </div>
          
          <div className="profile-hero-title">
             <p>Anime Favorito</p>
             <h1>{calificados.length > 0 ? calificados.reduce((prev, current) => (prev.rating > current.rating) ? prev : current).title : 'Próximo Favorito'}</h1>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
