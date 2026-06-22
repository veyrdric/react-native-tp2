import AnimeItem from './AnimeItem';

function AnimeList({ animes, onEdit, onDelete, onRate, onChangeStatus, readonly }) {
  if (animes.length === 0) {
    return (
      <div className="glass-panel p-[60px] text-center text-white/60 text-lg">
        No se encontraron animes en la lista.
      </div>
    );
  }

  return (
    <div className="grid">
      {animes.map(anime => (
        <AnimeItem 
          key={anime.id} 
          anime={anime} 
          onEdit={() => onEdit && onEdit(anime)} 
          onDelete={() => onDelete && onDelete(anime.id)}
          onRate={(rating) => onRate && onRate(anime.id, rating)}
          onChangeStatus={(status) => onChangeStatus && onChangeStatus(anime.id, status)}
          readonly={readonly}
        />
      ))}
    </div>
  );
}

export default AnimeList;
