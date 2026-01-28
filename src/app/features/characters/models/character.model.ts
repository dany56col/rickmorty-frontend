export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;

  location: {
    name: string;
  };

  episode: string[]
}
