import { useState, useEffect } from 'react';

function AnimeForm({ initialData, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    status: 'viendo',
    rating: 0,
    imageUrl: '',
    description: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold">
        {initialData ? 'Editar Anime' : 'Agregar Anime'}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Título *</label>
          <input 
            type="text" 
            name="title" 
            value={formData.title} 
            onChange={handleChange} 
            required 
            placeholder="Ej: Shingeki no Kyojin"
          />
        </div>

        <div className="form-group">
          <label>Estado *</label>
          <select name="status" value={formData.status} onChange={handleChange} required>
            <option value="viendo">Viendo</option>
            <option value="pendiente">Pendiente</option>
            <option value="terminado">Terminado</option>
          </select>
        </div>

        <div className="form-group">
          <label>Calificación (0-10)</label>
          <input 
            type="number" 
            name="rating" 
            min="0" 
            max="10" 
            value={formData.rating} 
            onChange={handleChange} 
          />
        </div>

        <div className="form-group">
          <label>URL de la Imagen</label>
          <input 
            type="url" 
            name="imageUrl" 
            value={formData.imageUrl} 
            onChange={handleChange} 
            placeholder="https://..."
          />
        </div>

        <div className="form-group">
          <label>Descripción</label>
          <textarea 
            name="description" 
            value={formData.description} 
            onChange={handleChange} 
            rows="3"
            placeholder="Una breve descripción..."
          />
        </div>

        <div className="flex gap-3 justify-end mt-6">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancelar
          </button>
          <button type="submit" className="btn">
            Guardar
          </button>
        </div>
      </form>
    </div>
  );
}

export default AnimeForm;
