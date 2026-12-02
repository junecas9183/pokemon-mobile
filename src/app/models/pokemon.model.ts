export interface PokemonApiResponse {
  id: number;
  name: string;
  weight: number;
  sprites: {
    front_default: string | null;
  };
}

export interface Pokemon {
  id: number;
  nome: string;
  pesoKg: number;
  imagem: string | null;
}
