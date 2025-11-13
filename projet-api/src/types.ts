// Type pour un jeu de société
export interface Game {
  id: number;
  name: string;
  players: string;
  time: string;
  category?: string; // Optionnel
}

// Type pour la réponse de l'API
export interface ApiResponse {
  message: string;
  total?: number;
  games?: Game[];
  game?: Game;
  error?: string;
}