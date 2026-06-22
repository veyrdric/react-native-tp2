import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

let users = [];
let animes = [];

let nextUserId = 1;
let nextAnimeId = 1;

// Auth
app.post('/api/register', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Username y password requeridos' });
  
  if (users.find(u => u.username === username)) {
    return res.status(400).json({ error: 'El usuario ya existe' });
  }

  const newUser = { id: nextUserId++, username, password };
  users.push(newUser);
  res.status(201).json({ id: newUser.id, username: newUser.username });
});

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: 'Credenciales inválidas' });
  res.json({ id: user.id, username: user.username });
});

app.get('/api/users', (req, res) => {
  res.json(users.map(u => ({ id: u.id, username: u.username })));
});

// Animes
app.get('/api/animes', (req, res) => {
  const { userId } = req.query;
  if (userId) {
    res.json(animes.filter(a => a.userId === parseInt(userId)));
  } else {
    res.json(animes);
  }
});

app.post('/api/animes', (req, res) => {
  const { userId, title, status, rating, imageUrl, description } = req.body;
  if (!userId || !title || !status) return res.status(400).json({ error: 'Faltan campos' });

  const newAnime = {
    id: nextAnimeId++,
    userId,
    title,
    status,
    rating: rating || 0,
    imageUrl: imageUrl || '',
    description: description || ''
  };
  animes.push(newAnime);
  res.status(201).json(newAnime);
});

app.put('/api/animes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = animes.findIndex(a => a.id === id);
  if (index === -1) return res.status(404).json({ error: 'No encontrado' });

  // Only allowed to update their own, but since we trust the client for now:
  const { title, status, rating, imageUrl, description } = req.body;
  
  animes[index] = {
    ...animes[index],
    title: title || animes[index].title,
    status: status || animes[index].status,
    rating: rating ?? animes[index].rating,
    imageUrl: imageUrl ?? animes[index].imageUrl,
    description: description ?? animes[index].description
  };
  res.json(animes[index]);
});

app.delete('/api/animes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = animes.findIndex(a => a.id === id);
  if (index === -1) return res.status(404).json({ error: 'No encontrado' });

  const deleted = animes.splice(index, 1);
  res.json(deleted[0]);
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));
