import React, { createContext, useReducer, useContext, useCallback } from 'react';

const AnimeContext = createContext();

// Acciones:
// SET_ANIMES: Carga inicial
// ADD_ANIME: Agregar elemento
// UPDATE_ANIME: Editar elemento
// DELETE_ANIME: Eliminar elemento
// SET_LOADING / SET_ERROR

const animeReducer = (state, action) => {
  switch (action.type) {
    case 'SET_ANIMES':
      return { ...state, animes: action.payload, loading: false, error: null };
    case 'ADD_ANIME':
      return { ...state, animes: [...state.animes, action.payload] };
    case 'UPDATE_ANIME':
      return { 
        ...state, 
        animes: state.animes.map(a => a.id === action.payload.id ? action.payload : a) 
      };
    case 'DELETE_ANIME':
      return { 
        ...state, 
        animes: state.animes.filter(a => a.id !== action.payload) 
      };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'CLEAR_STATE':
      return { ...state, animes: [], error: null, loading: false };
    default:
      return state;
  }
};

export const AnimeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(animeReducer, {
    animes: [],
    loading: false,
    error: null,
  });

  const API_URL = 'http://localhost:3000/api/animes';

  const fetchAnimes = useCallback(async (userId) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const res = await fetch(`${API_URL}?userId=${userId}`);
      if (!res.ok) throw new Error('Error al cargar animes');
      const data = await res.json();
      dispatch({ type: 'SET_ANIMES', payload: data });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
    }
  }, []);

  const addOrUpdateAnime = useCallback(async (animeData, userId) => {
    try {
      const isEditing = !!animeData.id && state.animes.some(a => a.id === animeData.id);
      const method = isEditing ? 'PUT' : 'POST';
      const url = isEditing ? `${API_URL}/${animeData.id}` : API_URL;

      const payload = { ...animeData, userId };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error('Error al guardar el anime');
      
      const data = await res.json();
      
      if (isEditing) {
        dispatch({ type: 'UPDATE_ANIME', payload: data });
      } else {
        dispatch({ type: 'ADD_ANIME', payload: data });
      }
    } catch (err) {
      alert(err.message);
    }
  }, [state.animes]);

  const deleteAnime = useCallback(async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este anime?')) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Error al eliminar');
      dispatch({ type: 'DELETE_ANIME', payload: id });
    } catch (err) {
      alert(err.message);
    }
  }, []);

  const clearAnimes = useCallback(() => {
    dispatch({ type: 'CLEAR_STATE' });
  }, []);

  return (
    <AnimeContext.Provider value={{
      animes: state.animes,
      loading: state.loading,
      error: state.error,
      fetchAnimes,
      addOrUpdateAnime,
      deleteAnime,
      clearAnimes
    }}>
      {children}
    </AnimeContext.Provider>
  );
};

export const useAnimeContext = () => useContext(AnimeContext);
