import express from 'express';

// Import des types
import { Game, ApiResponse } from './types';

const app = express();
const port = 3000;

// Middleware pour lire le JSON
app.use(express.json());

// Notre "base de données" en mémoire
let games: Game[] = [
  { id: 1, name: "Monopoly", players: "2-6", time: "60-180", category: "Stratégie" },
  { id: 2, name: "Uno", players: "2-8", time: "15-30", category: "Cartes" },
  { id: 3, name: "Scrabble", players: "2-4", time: "45-90", category: "Lettres" }
];

let nextId = 4;

// Route d'accueil
app.get('/', (req, res) => {
  const response: ApiResponse = {
    message: "Bienvenue sur l'API Jeux de Société !",
  };
  res.json(response);
});

// GET /games - Voir tous les jeux
app.get('/games', (req, res) => {
  const response: ApiResponse = {
    message: "Liste de tous les jeux",
    total: games.length,
    games: games
  };
  res.json(response);
});

// GET /games/:id - Voir un jeu par son ID
app.get('/games/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const game = games.find(g => g.id === id);
  
  if (!game) {
    const response: ApiResponse = {
      message: "Jeu non trouvé",
      error: `Aucun jeu avec l'ID ${id}`
    };
    return res.status(404).json(response);
  }
  
  const response: ApiResponse = {
    message: "Jeu trouvé",
    game: game
  };
  res.json(response);
});

// POST /games - Ajouter un nouveau jeu
app.post('/games', (req, res) => {
  const { name, players, time, category } = req.body;
  
  // Vérifier que le nom est présent
  if (!name) {
    const response: ApiResponse = {
      message: "Erreur de validation",
      error: "Le nom du jeu est obligatoire"
    };
    return res.status(400).json(response);
  }
  
  // Créer le nouveau jeu
  const newGame: Game = {
    id: nextId++,
    name: name,
    players: players || "?",
    time: time || "?",
    category: category || "Non classé"
  };
  
  games.push(newGame);
  
  const response: ApiResponse = {
    message: "Jeu ajouté avec succès !",
    game: newGame
  };
  res.status(201).json(response);
});

// PUT /games/:id - Modifier un jeu
app.put('/games/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, players, time, category } = req.body;
  
  const gameIndex = games.findIndex(g => g.id === id);
  
  if (gameIndex === -1) {
    const response: ApiResponse = {
      message: "Jeu non trouvé",
      error: `Aucun jeu avec l'ID ${id}`
    };
    return res.status(404).json(response);
  }
  
  // Mettre à jour le jeu
  if (name) games[gameIndex].name = name;
  if (players) games[gameIndex].players = players;
  if (time) games[gameIndex].time = time;
  if (category) games[gameIndex].category = category;
  
  const response: ApiResponse = {
    message: "Jeu modifié avec succès !",
    game: games[gameIndex]
  };
  res.json(response);
});

// DELETE /games/:id - Supprimer un jeu
app.delete('/games/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const gameIndex = games.findIndex(g => g.id === id);
  
  if (gameIndex === -1) {
    const response: ApiResponse = {
      message: "Jeu non trouvé",
      error: `Aucun jeu avec l'ID ${id}`
    };
    return res.status(404).json(response);
  }
  
  // Supprimer le jeu
  const deletedGame = games.splice(gameIndex, 1)[0];
  
  const response: ApiResponse = {
    message: "Jeu supprimé avec succès !",
    game: deletedGame
  };
  res.json(response);
});

// Nouvelle route : GET /games/category/:category
app.get('/games/category/:category', (req, res) => {
  const category = req.params.category;
  const filteredGames = games.filter(game => 
    game.category?.toLowerCase().includes(category.toLowerCase())
  );
  
  const response: ApiResponse = {
    message: `Jeux dans la catégorie "${category}"`,
    total: filteredGames.length,
    games: filteredGames
  };
  res.json(response);
});

// Démarrer le serveur
app.listen(port, () => {
  console.log(`🎮 Serveur TypeScript démarré sur http://localhost:${port}`);
  console.log(`📚 Endpoints disponibles:`);
  console.log(`   GET  /games`);
  console.log(`   GET  /games/1`);
  console.log(`   POST /games`);
  console.log(`   PUT  /games/1`);
  console.log(`   DELETE /games/1`);
  console.log(`   GET  /games/category/stratégie`);
});