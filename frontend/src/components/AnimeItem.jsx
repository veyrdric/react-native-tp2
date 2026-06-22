import { memo } from 'react';
import { Edit2, Trash2, Star } from 'lucide-react';

const AnimeItem = memo(({ anime, onEdit, onDelete, onRate, onChangeStatus, readonly }) => {
  const fallbackImage = 'https://images.unsplash.com/photo-1541562232579-512a21360020?auto=format&fit=crop&q=80';

  return (
    <div className="glass-panel anime-card">
      <div className="anime-image-container h-[200px]">
        <img 
          src={anime.imageUrl || fallbackImage} 
          alt={anime.title} 
          className="anime-image"
          onError={(e) => { e.target.src = fallbackImage; }}
        />
      </div>
      <div className="anime-content relative bg-transparent h-auto p-4">
        <h3 className="anime-title text-base drop-shadow-none text-[var(--text-color)] whitespace-normal">{anime.title}</h3>
        <div className="mb-3">
          <span className={`badge badge-${anime.status.toLowerCase()}`}>
            {anime.status}
          </span>
        </div>
        
        {anime.description && (
          <p className="text-[13px] text-white/60 mb-3 flex-1 line-clamp-3">
            {anime.description}
          </p>
        )}

        <div className="flex items-center gap-1 mb-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
            <Star 
              key={star} 
              size={18} 
              fill={star <= anime.rating ? '#FF9F0A' : 'none'} 
              color={star <= anime.rating ? '#FF9F0A' : 'rgba(255,255,255,0.2)'}
              className={`transition-transform duration-200 ${readonly ? 'cursor-default' : 'cursor-pointer'} ${star <= anime.rating ? 'drop-shadow-[0_0_5px_rgba(255,159,10,0.5)]' : ''}`}
              onClick={() => !readonly && onRate(star)}
              onMouseEnter={(e) => { if (!readonly) e.target.style.transform = 'scale(1.2)' }}
              onMouseLeave={(e) => { if (!readonly) e.target.style.transform = 'scale(1)' }}
            />
          ))}
        </div>

        {!readonly && (
          <>
            <div className="mb-4">
              <select 
                value={anime.status} 
                onChange={(e) => onChangeStatus && onChangeStatus(e.target.value)}
                className="px-3 py-2 text-[13px] bg-white/10"
              >
                <option value="viendo" className="text-black">Viendo</option>
                <option value="pendiente" className="text-black">Pendiente</option>
                <option value="terminado" className="text-black">Terminado</option>
              </select>
            </div>

            <div className="anime-actions mt-auto flex gap-2 justify-end">
              <button className="btn" onClick={onEdit} title="Editar">
                <Edit2 size={16} />
              </button>
              <button className="btn btn-danger" onClick={onDelete} title="Eliminar">
                <Trash2 size={16} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
});

export default AnimeItem;
