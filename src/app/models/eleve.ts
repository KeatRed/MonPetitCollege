// eleve.ts
export interface Eleve {
  id?: number;
  nom: string;
  prenom: string;
  genre: 'M' | 'F';
  ClasseId: number;
}
